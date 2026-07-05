package com.college.portal.controller;

import com.college.portal.entity.User;
import com.college.portal.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import javax.servlet.http.HttpServletRequest;

@RestController
@RequestMapping("/users")
public class UserController {
      @Autowired
    private UserService userService;
    @GetMapping
public List<User> getUsers() {
    return userService.getAllUsers();
}
@GetMapping("/me")
public User getMe(HttpServletRequest request) {
    String email = (String) request.getAttribute("email");
    return userService.getUserByEmail(email);
}
@GetMapping("/{id}")
public User getUser(@PathVariable Long id) {
    return userService.getUserById(id);
}
@PutMapping("/{id}")
public User updateUser(@PathVariable Long id, @RequestBody User user) {
    return userService.updateUser(id, user);
}
@DeleteMapping("/{id}")
public String deleteUser(@PathVariable Long id) {
    userService.deleteUser(id);
    return "User deleted successfully";
}
}
