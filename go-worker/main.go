package main

import (
	"context"
	"encoding/json"
	"log"
	"net/http"
	"os"
	"os/signal"
	"sync"
	"syscall"
	"time"

	"github.com/segmentio/kafka-go"
)

type TransactionCreatedEvent struct {
	EventID         string  `json:"eventId"`
	TransactionID   int64   `json:"transactionId"`
	Title           string  `json:"title"`
	Amount          float64 `json:"amount"`
	Type            string  `json:"type"`
	TransactionDate string  `json:"transactionDate"`
}

func main() {
	broker := envOrDefault("KAFKA_BROKER", "localhost:9092")
	topic := envOrDefault("KAFKA_TOPIC", "personal.finance.created")
	groupID := envOrDefault("KAFKA_GROUP_ID", "personal-go-worker")

	ctx, stop := signal.NotifyContext(context.Background(), os.Interrupt, syscall.SIGTERM)
	defer stop()

	// Simple in-memory idempotency store (replace with Redis/DB in production)
	var seen sync.Map

	reader := kafka.NewReader(kafka.ReaderConfig{
		Brokers:  []string{broker},
		Topic:    topic,
		GroupID:  groupID,
		MinBytes: 1,
		MaxBytes: 10e6,
	})
	defer reader.Close()

	// Lightweight HTTP health endpoint
	go startHealthServer()

	log.Printf("[go-worker] Listening Kafka topic=%s broker=%s group=%s", topic, broker, groupID)

	for {
		msg, err := reader.ReadMessage(ctx)
		if err != nil {
			if ctx.Err() != nil {
				log.Println("[go-worker] Shutting down cleanly")
				return
			}
			log.Printf("[go-worker] Read error: %v", err)
			time.Sleep(2 * time.Second)
			continue
		}

		var event TransactionCreatedEvent
		if err := json.Unmarshal(msg.Value, &event); err != nil {
			log.Printf("[go-worker] Invalid JSON payload: %v", err)
			continue
		}

		// Idempotency check
		if _, exists := seen.LoadOrStore(event.EventID, true); exists {
			log.Printf("[go-worker] Duplicate event skipped: %s", event.EventID)
			continue
		}

		handleTransactionEvent(event)
	}
}

func handleTransactionEvent(e TransactionCreatedEvent) {
	log.Printf("[go-worker] Processed event=%s tx=%d title=%q amount=%.2f type=%s",
		e.EventID, e.TransactionID, e.Title, e.Amount, e.Type)

	// Example async rule: alert on large expense (> 1,000,000 VND)
	if e.Type == "EXPENSE" && e.Amount >= 1000000 {
		log.Printf("[go-worker][ALERT] Large expense detected: %s (%.0f)", e.Title, e.Amount)
	}
}

func startHealthServer() {
	mux := http.NewServeMux()
	mux.HandleFunc("/health", func(w http.ResponseWriter, _ *http.Request) {
		w.Header().Set("Content-Type", "application/json")
		_, _ = w.Write([]byte(`{"status":"UP","service":"go-worker"}`))
	})
	log.Println("[go-worker] Health endpoint on :8081/health")
	if err := http.ListenAndServe(":8081", mux); err != nil {
		log.Printf("[go-worker] HTTP server stopped: %v", err)
	}
}

func envOrDefault(key, fallback string) string {
	if val := os.Getenv(key); val != "" {
		return val
	}
	return fallback
}
