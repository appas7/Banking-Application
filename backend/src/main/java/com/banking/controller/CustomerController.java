package com.banking.controller;

import com.banking.dto.*;
import com.banking.entity.*;
import com.banking.service.CustomerService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/customer")
@CrossOrigin(origins = "http://localhost:4200")
public class CustomerController {

    @Autowired
    private CustomerService customerService;

    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>> register(@RequestBody CustomerRegistrationDTO dto) {
        Customer customer = customerService.registerCustomer(dto);
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Customer registered successfully");
        response.put("customerId", customer.getCustomerId());
        response.put("accountNumber", customer.getAccountNumber());
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody LoginDTO dto) {
        Customer customer = customerService.login(dto.getEmail(), dto.getPassword());
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Login successful");
        response.put("customerId", customer.getCustomerId());
        response.put("email", customer.getEmail());
        response.put("accountNumber", customer.getAccountNumber());
        response.put("fullName", customer.getFullName());
        return ResponseEntity.ok(response);
    }

    @PutMapping("/change-password")
    public ResponseEntity<Map<String, Object>> changePassword(@RequestBody ChangePasswordDTO dto) {
        customerService.changePassword(dto);
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Password changed successfully");
        return ResponseEntity.ok(response);
    }

    @PostMapping("/{customerId}/account-closure-request")
    public ResponseEntity<Map<String, Object>> requestAccountClosure(
            @PathVariable Long customerId,
            @RequestBody AccountClosureRequestDTO dto) {
        AccountClosureRequest request = customerService.requestAccountClosure(customerId, dto);
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Account closure request submitted successfully");
        response.put("closureRequestId", request.getClosureRequestId());
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @GetMapping("/{customerId}/account-closure-requests")
    public ResponseEntity<List<AccountClosureRequest>> getAccountClosureRequests(@PathVariable Long customerId) {
        List<AccountClosureRequest> requests = customerService.getAccountClosureRequests(customerId);
        return ResponseEntity.ok(requests);
    }

    @GetMapping("/{customerId}/service-requests")
    public ResponseEntity<List<ServiceRequest>> getServiceRequests(@PathVariable Long customerId) {
        List<ServiceRequest> requests = customerService.getServiceRequests(customerId);
        return ResponseEntity.ok(requests);
    }

    @GetMapping("/{customerId}/billers")
    public ResponseEntity<List<Biller>> getBillers(@PathVariable Long customerId) {
        List<Biller> billers = customerService.getBillers(customerId);
        return ResponseEntity.ok(billers);
    }

    @GetMapping("/loan-products")
    public ResponseEntity<List<LoanProduct>> getLoanProducts() {
        List<LoanProduct> products = customerService.getLoanProducts();
        return ResponseEntity.ok(products);
    }

    @GetMapping("/{customerId}")
    public ResponseEntity<Customer> getCustomer(@PathVariable Long customerId) {
        Customer customer = customerService.getCustomerById(customerId);
        return ResponseEntity.ok(customer);
    }
}

