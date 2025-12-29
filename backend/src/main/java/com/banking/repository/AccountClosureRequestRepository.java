package com.banking.repository;

import com.banking.entity.AccountClosureRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface AccountClosureRequestRepository extends JpaRepository<AccountClosureRequest, Long> {
    List<AccountClosureRequest> findByCustomer_CustomerId(Long customerId);
    List<AccountClosureRequest> findByStatus(AccountClosureRequest.RequestStatus status);
}

