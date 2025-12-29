package com.banking.controller;

import com.banking.dto.*;
import com.banking.entity.*;
import com.banking.service.AdminService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:4200")
public class AdminController {

    @Autowired
    private AdminService adminService;

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody LoginDTO dto) {
        Admin admin = adminService.login(dto.getEmail(), dto.getPassword());
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Admin login successful");
        response.put("adminId", admin.getAdminId());
        response.put("email", admin.getEmail());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/closure-requests")
    public ResponseEntity<List<AccountClosureRequest>> getAllClosureRequests() {
        List<AccountClosureRequest> requests = adminService.getAllClosureRequests();
        return ResponseEntity.ok(requests);
    }

    @PutMapping("/closure-requests/{requestId}")
    public ResponseEntity<Map<String, Object>> approveClosureRequest(
            @PathVariable Long requestId,
            @RequestParam String action) {
        AccountClosureRequest request = adminService.approveClosureRequest(requestId, action);
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Closure request " + action.toLowerCase() + "d successfully");
        response.put("status", request.getStatus());
        return ResponseEntity.ok(response);
    }

    @GetMapping("/service-requests")
    public ResponseEntity<List<ServiceRequest>> getAllServiceRequests() {
        List<ServiceRequest> requests = adminService.getAllServiceRequests();
        return ResponseEntity.ok(requests);
    }

    @PutMapping("/service-requests/{requestId}")
    public ResponseEntity<Map<String, Object>> updateServiceRequest(
            @PathVariable Long requestId,
            @RequestParam String action) {
        ServiceRequest request = adminService.updateServiceRequest(requestId, action);
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Service request " + action.toLowerCase() + "d successfully");
        response.put("status", request.getStatus());
        return ResponseEntity.ok(response);
    }

    @PostMapping("/billers")
    public ResponseEntity<Map<String, Object>> addBiller(@RequestBody BillerDTO dto) {
        Biller biller = adminService.addBiller(dto);
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Biller added successfully");
        response.put("billerId", biller.getBillerId());
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @PostMapping("/loan-products")
    public ResponseEntity<Map<String, Object>> addLoanProduct(@RequestBody LoanProductDTO dto) {
        LoanProduct product = adminService.addLoanProduct(dto);
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Loan product added successfully");
        response.put("productId", product.getProductId());
        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }

    @GetMapping("/loan-products")
    public ResponseEntity<List<LoanProduct>> getAllLoanProducts() {
        List<LoanProduct> products = adminService.getAllLoanProducts();
        return ResponseEntity.ok(products);
    }
}

