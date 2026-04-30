package com.minibankpro.model;
import jakarta.persistence.*;import java.time.LocalDateTime;
@Entity public class SessionToken{ @Id public String token; @ManyToOne public Customer customer; public LocalDateTime createdAt=LocalDateTime.now(); }
