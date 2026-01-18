package com.placement.tracker.dto;



import java.util.Set;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CompanyRequest {
    private String name;
    private String logoUrl;
    private String website;
    private String industry;
    private String location;
    private String description;
    private Double averagePackage;
    private String companyType;
    private Set<String> requiredSkills;
    private Integer hiringCount;
}
