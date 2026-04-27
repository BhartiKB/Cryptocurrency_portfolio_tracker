package com.crypto.tracker.service;

import com.crypto.tracker.model.User;
import com.crypto.tracker.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public String register(User user) {
        if (user.getUsername() == null || user.getUsername().trim().isEmpty()) {
            return "Username cannot be empty";
        }
        if (user.getPassword() == null || user.getPassword().length() < 6) {
            return "Password must be at least 6 characters long";
        }
        if (userRepository.findByUsername(user.getUsername()) != null) {
            return "User already exists";
        }
        // Hash the password before saving
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        userRepository.save(user);
        return "User registered successfully";
    }

    public String login(User user) {
        User existing = userRepository.findByUsername(user.getUsername());

        if (existing != null && passwordEncoder.matches(user.getPassword(), existing.getPassword())) {
            return "Login successful";
        }
        return "Invalid credentials";
    }
}