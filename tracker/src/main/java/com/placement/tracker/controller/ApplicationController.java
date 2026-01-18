package com.placement.tracker.controller;

import com.placement.tracker.dto.*;
import com.placement.tracker.entity.Application;
import com.placement.tracker.service.ApplicationService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class ApplicationController {
    
    private final ApplicationService applicationService;
    
    @PostMapping("/create/{userId}")
    public ResponseEntity<Application> createApplication(
            @PathVariable Long userId,
            @RequestBody ApplicationRequest request) {
        Application application = applicationService.createApplication(userId, request);
        return ResponseEntity.ok(application);
    }
    
    @GetMapping("/user/{userId}")
    public ResponseEntity<List<ApplicationResponse>> getUserApplications(@PathVariable Long userId) {
        List<ApplicationResponse> applications = applicationService.getUserApplications(userId);
        return ResponseEntity.ok(applications);
    }
    
    @PutMapping("/{applicationId}/status")
    public ResponseEntity<ApplicationResponse> updateStatus(
            @PathVariable Long applicationId,
            @RequestParam String status) {
        ApplicationResponse updated = applicationService.updateApplicationStatus(applicationId, status);
        return ResponseEntity.ok(updated);
    }
    
    @GetMapping("/stats/{userId}")
    public ResponseEntity<DashboardStatsResponse> getDashboardStats(@PathVariable Long userId) {
        DashboardStatsResponse stats = applicationService.getDashboardStats(userId);
        return ResponseEntity.ok(stats);
    }
    
    @GetMapping("/skill-gap/{userId}/{companyId}")
    public ResponseEntity<SkillGapResponse> analyzeSkillGap(
            @PathVariable Long userId,
            @PathVariable Long companyId) {
        SkillGapResponse skillGap = applicationService.analyzeSkillGap(userId, companyId);
        return ResponseEntity.ok(skillGap);
    }
}