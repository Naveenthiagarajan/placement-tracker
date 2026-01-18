package com.placement.tracker.service;

import com.placement.tracker.dto.*;
import com.placement.tracker.entity.User;
import com.placement.tracker.repository.UserRepository;
import com.placement.tracker.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import com.placement.tracker.exception.BadRequestException;


@Service
@RequiredArgsConstructor
public class AuthService {
    
    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtUtil jwtUtil;
    
    @Transactional
    public AuthResponse register(RegisterRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }
        
        User user = new User();
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setFullName(request.getFullName());
        user.setCollege(request.getCollege());
        user.setBranch(request.getBranch());
        user.setRollNumber(request.getRollNumber());
        user.setCgpa(request.getCgpa());
        user.setRole("STUDENT");
        
        User savedUser = userRepository.save(user);
        
        String token = jwtUtil.generateToken(savedUser.getEmail(), savedUser.getId());
        
        return new AuthResponse(
            "Register Successfully",
            token,
            "Bearer",
            savedUser.getId(),
            savedUser.getEmail(),
            savedUser.getFullName(),
            savedUser.getRole()
        );
    }
    
    public AuthResponse login(LoginRequest request) {
    User user = userRepository.findByEmail(request.getEmail())
            .orElseThrow(() -> new BadRequestException("Invalid username or password"));

    if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
        throw new BadRequestException("Invalid username or password");
    }

    String token = jwtUtil.generateToken(user.getEmail(), user.getId());

    return new AuthResponse(
        "Login Successfully",
        token,
        "Bearer",
        user.getId(),
        user.getEmail(),
        user.getFullName(),
        user.getRole()
    );
   }
} 