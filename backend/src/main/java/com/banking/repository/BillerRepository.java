package com.banking.repository;

import com.banking.entity.Biller;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface BillerRepository extends JpaRepository<Biller, Long> {
    List<Biller> findByCustomer_CustomerId(Long customerId);
    List<Biller> findByAccountNumber(String accountNumber);
}

