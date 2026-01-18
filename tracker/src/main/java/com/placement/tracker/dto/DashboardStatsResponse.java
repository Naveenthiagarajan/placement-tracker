package com.placement.tracker.dto;



import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@NoArgsConstructor
@AllArgsConstructor
public class DashboardStatsResponse {
    private Long totalApplications;
    private Long appliedCount;
    private Long shortlistedCount;
    private Long interviewCount;
    private Long selectedCount;
    private Long rejectedCount;
}
