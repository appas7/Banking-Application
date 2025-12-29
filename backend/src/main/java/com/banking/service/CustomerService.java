package com.banking.service;

import com.banking.dto.*;
import com.banking.entity.*;
import com.banking.exception.*;
import com.banking.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CustomerService {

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

    public Customer registerCustomer(CustomerRegistrationDTO dto) {
        if (customerRepository.existsByEmail(dto.getEmail())) {
            throw new DuplicateEmailException("Email already exists: " + dto.getEmail());
        }

        Customer customer = new Customer();
        customer.setFullName(dto.getFullName());
        customer.setEmail(dto.getEmail());
        customer.setPassword(dto.getPassword());
        customer.setMobileNumber(dto.getMobileNumber());
        customer.setCity(dto.getCity());

        return customerRepository.save(customer);
    }

    public Customer login(String email, String password) {
        Customer customer = customerRepository.findByEmail(email)
                .orElseThrow(() -> new InvalidCredentialsException("Invalid email or password"));

        if (!customer.getPassword().equals(password)) {
            throw new InvalidCredentialsException("Invalid email or password");
        }

        return customer;
    }

    @Transactional
    public void changePassword(ChangePasswordDTO dto) {
        Customer customer = customerRepository.findByEmail(dto.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found with email: " + dto.getEmail()));

        if (!customer.getPassword().equals(dto.getOldPassword())) {
            throw new InvalidCredentialsException("Old password does not match");
        }

        if (!dto.getNewPassword().equals(dto.getConfirmPassword())) {
            throw new InvalidInputException("New password and confirm password do not match");
        }

        customer.setPassword(dto.getNewPassword());
        customerRepository.save(customer);
    }

    public AccountClosureRequest requestAccountClosure(Long customerId, AccountClosureRequestDTO dto) {
        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found"));

        if (!customer.getAccountNumber().equals(dto.getAccountNumber())) {
            throw new InvalidInputException("Account number does not match");
        }

        AccountClosureRequest request = new AccountClosureRequest();
        request.setCustomer(customer);
        request.setAccountNumber(dto.getAccountNumber());
        request.setReason(dto.getReason());
        request.setStatus(AccountClosureRequest.RequestStatus.PENDING);

        return closureRequestRepository.save(request);
    }

    public List<AccountClosureRequest> getAccountClosureRequests(Long customerId) {
        return closureRequestRepository.findByCustomer_CustomerId(customerId);
    }

    public List<ServiceRequest> getServiceRequests(Long customerId) {
        return serviceRequestRepository.findByCustomer_CustomerId(customerId);
    }

    public List<Biller> getBillers(Long customerId) {
        Customer customer = customerRepository.findById(customerId)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found"));
        return billerRepository.findByAccountNumber(customer.getAccountNumber());
    }

    public List<LoanProduct> getLoanProducts() {
        return loanProductRepository.findByStatus(LoanProduct.ProductStatus.ACTIVE);
    }

    public Customer getCustomerById(Long customerId) {
        return customerRepository.findById(customerId)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found"));
    }
}

