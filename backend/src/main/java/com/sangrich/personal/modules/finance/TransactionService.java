package com.sangrich.personal.modules.finance;

import com.sangrich.personal.common.events.TransactionCreatedEvent;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class TransactionService {

    private final TransactionRepository repository;
    private final ApplicationEventPublisher eventPublisher;

    public TransactionService(TransactionRepository repository, ApplicationEventPublisher eventPublisher) {
        this.repository = repository;
        this.eventPublisher = eventPublisher;
    }

    public Map<String, Object> getSummaryAndList() {
        List<Transaction> items = repository.findAllByOrderByTransactionDateDescIdDesc();
        BigDecimal income = items.stream()
                .filter(t -> t.getType() == Transaction.Type.INCOME)
                .map(Transaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        BigDecimal expense = items.stream()
                .filter(t -> t.getType() == Transaction.Type.EXPENSE)
                .map(Transaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        return Map.of(
                "totalIncome", income,
                "totalExpense", expense,
                "balance", income.subtract(expense),
                "items", items
        );
    }

    @Transactional
    public Transaction create(Transaction transaction) {
        Transaction saved = repository.save(transaction);
        eventPublisher.publishEvent(new TransactionCreatedEvent(
                UUID.randomUUID().toString(),
                saved.getId(),
                saved.getTitle(),
                saved.getAmount(),
                saved.getType().name(),
                saved.getTransactionDate()
        ));
        return saved;
    }

    public void delete(Long id) {
        repository.deleteById(id);
    }
}
