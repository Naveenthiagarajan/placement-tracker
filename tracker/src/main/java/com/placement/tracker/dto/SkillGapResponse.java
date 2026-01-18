package com.placement.tracker.dto;



import java.util.Set;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class SkillGapResponse {
    private Set<String> userSkills;
    private Set<String> requiredSkills;
    private Set<String> matchingSkills;
    private Set<String> missingSkills;
    private Double matchPercentage;
}
