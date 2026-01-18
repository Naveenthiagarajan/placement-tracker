package com.placement.tracker.dto;


import java.time.LocalDate;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ApplicationResponse {
    private Long id;
    private String companyName;
    private String companyLogo;
    private String position;
    private String applicationType;
    private String status;
    private LocalDate appliedDate;
    private LocalDate deadlineDate;
    private Integer completedRounds;
    private Integer totalRounds;
    private String currentRound;
}
