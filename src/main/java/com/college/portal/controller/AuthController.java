package com.college.portal.controller;

import com.college.portal.entity.User;
import com.college.portal.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import com.college.portal.util.JwtUtil;
@RestController
@RequestMapping("/auth")
public class AuthController {
    @Autowired
    private JwtUtil jwtUtil;
    @Autowired
    private UserService userService;

    // REGISTER
@PostMapping("/register")
public String register(@RequestBody User user) {

    System.out.println("=== REGISTER API CALLED ===");
    System.out.println("Email: " + user.getEmail());
    System.out.println("Password: " + user.getPassword());
    System.out.println("Name: " + user.getName());

    return userService.register(user);
}

    // LOGIN
 @PostMapping("/login")
public String login(@RequestBody User user) {

    // ✅ Step 1: Check empty input
    if (user.getEmail() == null || user.getEmail().isEmpty() ||
        user.getPassword() == null || user.getPassword().isEmpty()) {
        throw new RuntimeException("Email and password must not be empty");
    }

    // ✅ Step 2: Validate user
    User existingUser = userService.loginUser(
            user.getEmail(),
            user.getPassword()
    );

    // ✅ Step 3: Return token only if valid
    if (existingUser != null) {
        return jwtUtil.generateToken(
    existingUser.getEmail(),
    existingUser.getRole().name()
);
    } else {
        throw new RuntimeException("INVALID_LOGIN");
    }
}
//forgot password
@PostMapping("/forgot-password")
public ResponseEntity<String> forgotPassword(@RequestParam String email) {

    User user = userService.getUserByEmail(email);

    if (user == null) {
        return ResponseEntity.badRequest().body("User not found");
    }

    return ResponseEntity.ok("User verified");
}
@PutMapping("/reset-password")
public ResponseEntity<String> resetPassword(
        @RequestParam String email,
        @RequestParam String newPassword) {

    userService.resetPassword(email, newPassword);
    return ResponseEntity.ok("Password updated successfully");
}
}
