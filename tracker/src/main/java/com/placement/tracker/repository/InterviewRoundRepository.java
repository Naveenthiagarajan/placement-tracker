package com.placement.tracker.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.placement.tracker.entity.InterviewRound;


@Repository
public interface InterviewRoundRepository extends JpaRepository<InterviewRound, Long> {
    List<InterviewRound> findByApplicationId(Long applicationId);
    List<InterviewRound> findByApplicationIdOrderByRoundNumberAsc(Long applicationId);
    
    @Query("SELECT ir FROM InterviewRound ir WHERE ir.application.user.id = :userId AND ir.status = 'SCHEDULED' ORDER BY ir.scheduledAt ASC")
    List<InterviewRound> findUpcomingInterviewsByUser(Long userId);
}