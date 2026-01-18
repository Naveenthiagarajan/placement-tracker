package com.placement.tracker.service;

import com.placement.tracker.dto.*;
import com.placement.tracker.entity.*;
import com.placement.tracker.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.*;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ApplicationService {
    
    private final ApplicationRepository applicationRepository;
    private final UserRepository userRepository;
    private final CompanyRepository companyRepository;
    
    @Transactional
    public Application createApplication(Long userId, ApplicationRequest request) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Company company = companyRepository.findById(request.getCompanyId())
                .orElseThrow(() -> new RuntimeException("Company not found"));
        
        Application application = new Application();
        application.setUser(user);
        application.setCompany(company);
        application.setPosition(request.getPosition());
        application.setApplicationType(request.getApplicationType());
        application.setDeadlineDate(request.getDeadlineDate());
        application.setNotes(request.getNotes());
        application.setStatus("APPLIED");
        
        return applicationRepository.save(application);
    }
    
    public List<ApplicationResponse> getUserApplications(Long userId) {
        List<Application> applications = applicationRepository.findByUserId(userId);
        
        return applications.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    public ApplicationResponse updateApplicationStatus(Long applicationId, String status) {
        Application application = applicationRepository.findById(applicationId)
                .orElseThrow(() -> new RuntimeException("Application not found"));
        
        application.setStatus(status);
        Application updated = applicationRepository.save(application);
        
        return convertToResponse(updated);
    }
    
    public DashboardStatsResponse getDashboardStats(Long userId) {
        DashboardStatsResponse stats = new DashboardStatsResponse();
        stats.setTotalApplications(applicationRepository.countByUserIdAndStatus(userId, null));
        stats.setAppliedCount(applicationRepository.countByUserIdAndStatus(userId, "APPLIED"));
        stats.setShortlistedCount(applicationRepository.countByUserIdAndStatus(userId, "SHORTLISTED"));
        stats.setInterviewCount(applicationRepository.countByUserIdAndStatus(userId, "INTERVIEW_SCHEDULED"));
        stats.setSelectedCount(applicationRepository.countByUserIdAndStatus(userId, "SELECTED"));
        stats.setRejectedCount(applicationRepository.countByUserIdAndStatus(userId, "REJECTED"));
        
        return stats;
    }
    
    public SkillGapResponse analyzeSkillGap(Long userId, Long companyId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        
        Company company = companyRepository.findById(companyId)
                .orElseThrow(() -> new RuntimeException("Company not found"));
        
        Set<String> userSkills = user.getSkills();
        Set<String> requiredSkills = company.getRequiredSkills();
        
        Set<String> matchingSkills = new HashSet<>(userSkills);
        matchingSkills.retainAll(requiredSkills);
        
        Set<String> missingSkills = new HashSet<>(requiredSkills);
        missingSkills.removeAll(userSkills);
        
        double matchPercentage = requiredSkills.isEmpty() ? 0 : 
            (matchingSkills.size() * 100.0) / requiredSkills.size();
        
        SkillGapResponse response = new SkillGapResponse();
        response.setUserSkills(userSkills);
        response.setRequiredSkills(requiredSkills);
        response.setMatchingSkills(matchingSkills);
        response.setMissingSkills(missingSkills);
        response.setMatchPercentage(Math.round(matchPercentage * 100.0) / 100.0);
        
        return response;
    }
    
    private ApplicationResponse convertToResponse(Application app) {
        ApplicationResponse response = new ApplicationResponse();
        response.setId(app.getId());
        response.setCompanyName(app.getCompany().getName());
        response.setCompanyLogo(app.getCompany().getLogoUrl());
        response.setPosition(app.getPosition());
        response.setApplicationType(app.getApplicationType());
        response.setStatus(app.getStatus());
        response.setAppliedDate(app.getAppliedDate());
        response.setDeadlineDate(app.getDeadlineDate());
        response.setCompletedRounds(app.getCompletedRounds());
        response.setTotalRounds(app.getTotalRounds());
        response.setCurrentRound(app.getCurrentRound());
        return response;
    }
}