package com.college.portal.service;

import com.college.portal.entity.User;
import com.college.portal.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import org.springframework.security.crypto.password.PasswordEncoder;
@Service

public class UserService {
    @Autowired
private PasswordEncoder passwordEncoder;
public User changeUserRole(Long id, User.Role role) {
    User user = getUserById(id);
    user.setRole(role);
    return userRepository.save(user);
}
public void resetPassword(String email, String newPassword) {

    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    user.setPassword(passwordEncoder.encode(newPassword));

    userRepository.save(user);
}
    public User updateUser(Long id, User newUser) {

    User user = userRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("User not found"));

    if (newUser.getName() != null) {
        user.setName(newUser.getName());
    }

    if (newUser.getEmail() != null) {
        user.setEmail(newUser.getEmail());
    }

    //  for admin
    if (newUser.getRole() != null) {
        user.setRole(newUser.getRole());
    }

    return userRepository.save(user);
}
public User getUserById(Long id) {
    return userRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("User not found"));
}
    public List<User> getAllUsers() {
    return userRepository.findAll();
}
public void deleteUser(Long id) {
    User user = userRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("User not found"));

    userRepository.delete(user);
}
    public String register(User user) {

    System.out.println("=== INSIDE SERVICE REGISTER ===");

    if (user.getEmail() == null || user.getPassword() == null) {
        System.out.println("Sorry Email or Password is NULL");
    }

    System.out.println("Checking if user exists...");

    if (userRepository.findByEmail(user.getEmail()).isPresent()) {
        System.out.println("Sorry User already exists");
        return "User already exists";
    }

    System.out.println("Saving user to DB...");
    user.setRole(User.Role.USER);
    user.setPassword(passwordEncoder.encode(user.getPassword()));
    userRepository.save(user);

    System.out.println(" User saved successfully");

    return "User registered successfully";
}
public User loginUser(String email, String password) {

    User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));

    if (!passwordEncoder.matches(password, user.getPassword())) {
        throw new RuntimeException("Invalid credentials");
    }

    return user;
}
public User getUserByEmail(String email) {
    return userRepository.findByEmail(email).orElse(null);
}

    @Autowired
    private UserRepository userRepository;

    public User saveUser(User user) {
        return userRepository.save(user);
    }
}
