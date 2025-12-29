package com.banking.entity;

import jakarta.persistence.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "billers")
public class Biller {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "biller_id")
    private Long billerId;

    @ManyToOne
    @JoinColumn(name = "customer_id", nullable = false)
    private Customer customer;

    @Column(name = "account_number", nullable = false)
    private String accountNumber;

    @Column(name = "biller_name", nullable = false)
    private String billerName;

    @Column(name = "biller_type", nullable = false)
    @Enumerated(EnumType.STRING)
    private BillerType billerType;

    @Column(name = "biller_account_number", nullable = false)
    private String billerAccountNumber;

    @Column(name = "added_date")
    private LocalDateTime addedDate;

    @Column(name = "status")
    @Enumerated(EnumType.STRING)
    private BillerStatus status = BillerStatus.ACTIVE;

    @PrePersist
    protected void onCreate() {
        addedDate = LocalDateTime.now();
    }

    public enum BillerType {
        ELECTRICITY, WATER, GAS, MOBILE
    }

    public enum BillerStatus {
        ACTIVE, INACTIVE
    }

    // Getters and Setters
    public Long getBillerId() {
        return billerId;
    }

    public void setBillerId(Long billerId) {
        this.billerId = billerId;
    }

    public Customer getCustomer() {
        return customer;
    }

    public void setCustomer(Customer customer) {
        this.customer = customer;
    }

    public String getAccountNumber() {
        return accountNumber;
    }

    public void setAccountNumber(String accountNumber) {
        this.accountNumber = accountNumber;
    }

    public String getBillerName() {
        return billerName;
    }

    public void setBillerName(String billerName) {
        this.billerName = billerName;
    }

    public BillerType getBillerType() {
        return billerType;
    }

    public void setBillerType(BillerType billerType) {
        this.billerType = billerType;
    }

    public String getBillerAccountNumber() {
        return billerAccountNumber;
    }

    public void setBillerAccountNumber(String billerAccountNumber) {
        this.billerAccountNumber = billerAccountNumber;
    }

    public LocalDateTime getAddedDate() {
        return addedDate;
    }

    public void setAddedDate(LocalDateTime addedDate) {
        this.addedDate = addedDate;
    }

    public BillerStatus getStatus() {
        return status;
    }

    public void setStatus(BillerStatus status) {
        this.status = status;
    }
}

