package com.placement.tracker.entity;

import java.time.LocalDateTime;
import java.util.HashSet;
import java.util.Set;

import jakarta.persistence.CollectionTable;
import jakarta.persistence.Column;
import jakarta.persistence.ElementCollection;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.PreUpdate;
import jakarta.persistence.Table;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "companies")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Company {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @Column(nullable = false)
    private String name;
    
    private String logoUrl;
    private String website;
    private String industry;
    private String location;
    
    @Column(length = 2000)
    private String description;
    
    private Double averagePackage;
    private String companyType; // Product/Service/Startup
    
    @ElementCollection(fetch = FetchType.EAGER)
    @CollectionTable(name = "company_required_skills", joinColumns = @JoinColumn(name = "company_id"))
    @Column(name = "skill")
    private Set<String> requiredSkills = new HashSet<>();
    
    private Integer hiringCount; // Number of positions
    
    @Column(nullable = false)
    private LocalDateTime createdAt = LocalDateTime.now();
    
    private LocalDateTime updatedAt;
    
    @PreUpdate
    public void setUpdatedAt() {
        this.updatedAt = LocalDateTime.now();
    }
}