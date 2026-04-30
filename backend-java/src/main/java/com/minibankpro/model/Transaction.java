package com.minibankpro.model;
import jakarta.persistence.*;import java.math.BigDecimal;import java.time.LocalDateTime;
@Entity public class Transaction{ @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id; @ManyToOne public Account account; @Column(nullable=false) public String type; @Column(nullable=false,precision=14,scale=2) public BigDecimal amount; @Column(nullable=false,length=700) public String description; public LocalDateTime createdAt=LocalDateTime.now(); }
