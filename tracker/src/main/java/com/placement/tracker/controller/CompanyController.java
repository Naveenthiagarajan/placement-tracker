package com.placement.tracker.controller;

import com.placement.tracker.dto.CompanyRequest;
import com.placement.tracker.entity.Company;
import com.placement.tracker.repository.CompanyRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/companies")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class CompanyController {
    
    private final CompanyRepository companyRepository;
    
    @PostMapping
    public ResponseEntity<Company> createCompany(@RequestBody CompanyRequest request) {
        Company company = new Company();
        company.setName(request.getName());
        company.setLogoUrl(request.getLogoUrl());
        company.setWebsite(request.getWebsite());
        company.setIndustry(request.getIndustry());
        company.setLocation(request.getLocation());
        company.setDescription(request.getDescription());
        company.setAveragePackage(request.getAveragePackage());
        company.setCompanyType(request.getCompanyType());
        company.setRequiredSkills(request.getRequiredSkills());
        company.setHiringCount(request.getHiringCount());
        
        Company saved = companyRepository.save(company);
        return ResponseEntity.ok(saved);
    }
    
    @GetMapping
    public ResponseEntity<List<Company>> getAllCompanies() {
        List<Company> companies = companyRepository.findAll();
        return ResponseEntity.ok(companies);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<Company> getCompanyById(@PathVariable Long id) {
        Company company = companyRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Company not found"));
        return ResponseEntity.ok(company);
    }
    
    @GetMapping("/search")
    public ResponseEntity<List<Company>> searchCompanies(@RequestParam String name) {
        List<Company> companies = companyRepository.findByNameContainingIgnoreCase(name);
        return ResponseEntity.ok(companies);
    }
    
    @PutMapping("/{id}")
    public ResponseEntity<Company> updateCompany(
            @PathVariable Long id,
            @RequestBody CompanyRequest request) {
        Company company = companyRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Company not found"));
        
        company.setName(request.getName());
        company.setLogoUrl(request.getLogoUrl());
        company.setWebsite(request.getWebsite());
        company.setIndustry(request.getIndustry());
        company.setLocation(request.getLocation());
        company.setDescription(request.getDescription());
        company.setAveragePackage(request.getAveragePackage());
        company.setCompanyType(request.getCompanyType());
        company.setRequiredSkills(request.getRequiredSkills());
        company.setHiringCount(request.getHiringCount());
        
        Company updated = companyRepository.save(company);
        return ResponseEntity.ok(updated);
    }
    
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCompany(@PathVariable Long id) {
        companyRepository.deleteById(id);
        return ResponseEntity.ok().build();
    }
}