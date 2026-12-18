package com.sangrich.personal.common.events;

import java.math.BigDecimal;
import java.time.LocalDate;

public record TransactionCreatedEvent(
        String eventId,
        Long transactionId,
        String title,
        BigDecimal amount,
        String type,
        LocalDate transactionDate
) {
}
