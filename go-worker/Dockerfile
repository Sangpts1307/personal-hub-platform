FROM golang:1.23-alpine AS builder
WORKDIR /app
COPY go.mod ./
RUN go mod download || true
COPY . .
RUN go mod tidy && CGO_ENABLED=0 go build -o worker .

FROM alpine:3.21
WORKDIR /app
COPY --from=builder /app/worker .
EXPOSE 8081
CMD ["./worker"]
