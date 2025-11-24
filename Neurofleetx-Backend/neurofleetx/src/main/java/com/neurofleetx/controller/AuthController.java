package com.neurofleetx.controller;

import com.neurofleetx.dto.LoginRequest;
import com.neurofleetx.dto.RegisterRequest;
import com.neurofleetx.entity.User;
import com.neurofleetx.repository.UserRepository;
import com.neurofleetx.util.JwtUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus; // Import HttpStatus
import org.springframework.http.ResponseEntity; // Import ResponseEntity
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    public UserRepository userRepository;
    @Autowired
    public  PasswordEncoder passwordEncoder;
    @Autowired
    public JwtUtil jwtUtil;

    @PostMapping("/register")
    public ResponseEntity<String> register(
            @RequestBody RegisterRequest request,
            @RequestHeader(value = "Authorization", required = false) String authHeader
    ) {

        // Only admin can create users
        if (authHeader == null || !authHeader.startsWith("Bearer ")) {
            return new ResponseEntity<>("Only admin can register users!", HttpStatus.FORBIDDEN);
        }

        String token = authHeader.substring(7);
        String creatorRole = jwtUtil.extractRole(token);

        if (!"ADMIN".equals(creatorRole)) {
            return new ResponseEntity<>("Only admin can create accounts!", HttpStatus.FORBIDDEN);
        }

        // Validate email
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            return new ResponseEntity<>("Email already registered!", HttpStatus.CONFLICT);
        }

        // Allowed roles: ADMIN, MANAGER
        String role = request.getRole();
        if (!role.equals("ADMIN") && !role.equals("MANAGER")) {
            return new ResponseEntity<>("Invalid role! Allowed: ADMIN, MANAGER", HttpStatus.BAD_REQUEST);
        }

        // Create User account
        User user = User.builder()
                .name(request.getName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(role)
                .build();

        userRepository.save(user);

        return new ResponseEntity<>("User (" + role + ") created successfully!", HttpStatus.CREATED);
    }



    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody LoginRequest request) {
        Optional<User> optionalUser = userRepository.findByEmail(request.getEmail());
        if (optionalUser.isEmpty() ||
                !passwordEncoder.matches(request.getPassword(), optionalUser.get().getPassword())) {
            return new ResponseEntity<>("Invalid email or password!", HttpStatus.UNAUTHORIZED);
        }

        User user = optionalUser.get();
        String token = jwtUtil.generateToken(user.getEmail(), user.getRole(),user.getId());

        return ResponseEntity.ok(
                Map.of("token", token, "role", user.getRole())
        );
    }

}