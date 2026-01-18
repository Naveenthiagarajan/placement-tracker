package com.placement.tracker.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.placement.tracker.entity.Application;


@Repository
public interface ApplicationRepository extends JpaRepository<Application, Long> {
    List<Application> findByUserId(Long userId);
    List<Application> findByUserIdAndStatus(Long userId, String status);
    List<Application> findByCompanyId(Long companyId);
    
    @Query("SELECT a FROM Application a WHERE a.user.id = :userId ORDER BY a.appliedDate DESC")
    List<Application> findRecentApplicationsByUser(Long userId);
    
    @Query("SELECT COUNT(a) FROM Application a WHERE a.user.id = :userId AND a.status = :status")
    Long countByUserIdAndStatus(Long userId, String status);
}