package com.banking.service;

import com.banking.dto.*;
import com.banking.entity.*;
import com.banking.exception.*;
import com.banking.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
public class AdminService {

    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private CustomerRepository customerRepository;

    @Autowired
    private AccountClosureRequestRepository closureRequestRepository;

    @Autowired
    private ServiceRequestRepository serviceRequestRepository;

    @Autowired
    private BillerRepository billerRepository;

    @Autowired
    private LoanProductRepository loanProductRepository;

    public Admin login(String email, String password) {
        Admin admin = adminRepository.findByEmailAndPassword(email, password)
                .orElseThrow(() -> new InvalidCredentialsException("Invalid email or password"));
        return admin;
    }

    @Transactional
    public AccountClosureRequest approveClosureRequest(Long requestId, String action) {
        AccountClosureRequest request = closureRequestRepository.findById(requestId)
                .orElseThrow(() -> new ResourceNotFoundException("Closure request not found"));

        if ("APPROVE".equalsIgnoreCase(action)) {
            request.setStatus(AccountClosureRequest.RequestStatus.APPROVED);
            Customer customer = request.getCustomer();
            customer.setAccountStatus(Customer.AccountStatus.INACTIVE);
            customerRepository.save(customer);
        } else if ("REJECT".equalsIgnoreCase(action)) {
            request.setStatus(AccountClosureRequest.RequestStatus.REJECTED);
        } else {
            throw new InvalidInputException("Invalid action. Use APPROVE or REJECT");
        }

        return closureRequestRepository.save(request);
    }

    public List<AccountClosureRequest> getAllClosureRequests() {
        return closureRequestRepository.findAll();
    }

    public List<ServiceRequest> getAllServiceRequests() {
        return serviceRequestRepository.findAll();
    }

    @Transactional
    public ServiceRequest updateServiceRequest(Long requestId, String action) {
        ServiceRequest request = serviceRequestRepository.findById(requestId)
                .orElseThrow(() -> new ResourceNotFoundException("Service request not found"));

        if ("APPROVE".equalsIgnoreCase(action)) {
            request.setStatus(ServiceRequest.RequestStatus.APPROVED);
        } else if ("REJECT".equalsIgnoreCase(action)) {
            request.setStatus(ServiceRequest.RequestStatus.REJECTED);
        } else {
            throw new InvalidInputException("Invalid action. Use APPROVE or REJECT");
        }

        return serviceRequestRepository.save(request);
    }

    public Biller addBiller(BillerDTO dto) {
        Customer customer = customerRepository.findById(dto.getCustomerId())
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found"));

        if (!customer.getAccountNumber().equals(dto.getAccountNumber())) {
            throw new InvalidInputException("Account number does not match customer");
        }

        Biller biller = new Biller();
        biller.setCustomer(customer);
        biller.setAccountNumber(dto.getAccountNumber());
        biller.setBillerName(dto.getBillerName());
        biller.setBillerType(Biller.BillerType.valueOf(dto.getBillerType().toUpperCase()));
        biller.setBillerAccountNumber(dto.getBillerAccountNumber());
        biller.setStatus(Biller.BillerStatus.ACTIVE);

        return billerRepository.save(biller);
    }

    public LoanProduct addLoanProduct(LoanProductDTO dto) {
        LoanProduct product = new LoanProduct();
        product.setLoanType(LoanProduct.LoanType.valueOf(dto.getLoanType().toUpperCase()));
        product.setInterestRate(dto.getInterestRate());
        product.setMinimumAmount(dto.getMinimumAmount());
        product.setMaximumAmount(dto.getMaximumAmount());
        product.setTenureYears(dto.getTenureYears());
        product.setStatus(LoanProduct.ProductStatus.ACTIVE);

        return loanProductRepository.save(product);
    }

    public List<LoanProduct> getAllLoanProducts() {
        return loanProductRepository.findAll();
    }
}

