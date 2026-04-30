package com.minibankpro.dto;import jakarta.validation.constraints.*;import java.math.BigDecimal;public record MoneyRequest(@NotNull @DecimalMin("0.01") BigDecimal amount){}
