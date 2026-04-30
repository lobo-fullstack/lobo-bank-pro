package com.minibankpro.repository;
import com.minibankpro.model.Transaction;import org.springframework.data.jpa.repository.JpaRepository;import java.util.*;
public interface TransactionRepository extends JpaRepository<Transaction,Long>{
 java.util.List<Transaction> findByAccountIdOrderByCreatedAtDesc(Long accountId);
}
