package com.minibankpro.repository;
import com.minibankpro.model.Account;import org.springframework.data.jpa.repository.JpaRepository;import java.util.*;
public interface AccountRepository extends JpaRepository<Account,Long>{
 Optional<Account> findByNumber(String number); Optional<Account> findByCustomerId(Long customerId);
}
