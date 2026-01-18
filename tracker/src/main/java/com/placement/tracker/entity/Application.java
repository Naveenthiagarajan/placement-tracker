package com.placement.tracker.entity;

import java.time.LocalDate;
import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import jakarta.persistence.UniqueConstraint;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "applications",
    uniqueConstraints = {
        @UniqueConstraint(columnNames = {"user_id", "company_id", "position"})
    }
)
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Application {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "company_id", nullable = false)
    private Company company;
    
    @Column(nullable = false)
    private String position; // Software Engineer, Data Analyst, etc.
    
    @Column(nullable = false)
    private String applicationType; // Internship, Full-time
    
    @Column(nullable = false)
    private String status = "APPLIED"; 
    // APPLIED, SHORTLISTED, OA_PENDING, OA_COMPLETED, 
    // INTERVIEW_SCHEDULED, INTERVIEW_CLEARED, REJECTED, SELECTED
    
    private LocalDate appliedDate = LocalDate.now();
    private LocalDate deadlineDate;
    
    private String currentRound; // Resume Screening, Round 1, Round 2, HR
    private Integer totalRounds = 0;
    private Integer completedRounds = 0;
    
    @Column(length = 2000)
    private String notes; // Personal notes about preparation
    
    private String packageOffered; // CTC if selected
    
    @Column(nullable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
    
    private LocalDateTime updatedAt;
    
    @PreUpdate
    public void setUpdatedAt() {
        this.updatedAt = LocalDateTime.now();
    }
}