package com.placement.tracker.dto;



import java.time.LocalDate;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@NoArgsConstructor
@AllArgsConstructor
public class ApplicationRequest {
    private Long companyId;
    private String position;
    private String applicationType;
    private LocalDate deadlineDate;
    private String notes;
}
