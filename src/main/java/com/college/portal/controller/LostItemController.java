package com.college.portal.controller;

import com.college.portal.entity.*;
import com.college.portal.repository.*;
import com.college.portal.service.FileStorageService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import javax.servlet.http.HttpServletRequest;
import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/lost-items")
public class LostItemController {

    @Autowired
    private LostItemRepository lostRepo;

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private FileStorageService fileStorageService;

    //  CREATE LOST ITEM (WITH IMAGE)
    @PostMapping(consumes = "multipart/form-data")
    public LostItem addLost(
            @RequestParam("name") String name,
            @RequestParam("description") String description,
            @RequestParam("location") String location,
            @RequestParam("category") String category,
            @RequestParam("file") MultipartFile file,
            HttpServletRequest request) {

        String email = (String) request.getAttribute("email");

//  DEBUG
System.out.println("EMAIL FROM REQUEST: " + email);

// SAFETY CHECK
if (email == null) {
    throw new RuntimeException("User not authenticated. Email is null.");
}

        User user = userRepo.findByEmail(email).orElseThrow();

        String imageUrl = fileStorageService.saveFile(file);

        LostItem item = new LostItem();
        item.setName(name);
        item.setDescription(description);
        item.setLocation(location);
        item.setCategory(category);
        item.setImageUrl(imageUrl);
        item.setDate(LocalDate.now());
        item.setStatus(ItemStatus.LOST);
        item.setUser(user);

        return lostRepo.save(item);
    }

    // GET ALL LOST ITEMS
@GetMapping
public List<LostItem> getAll() {
    return lostRepo.findAll()
        .stream()
        .filter(item -> item.getStatus() != ItemStatus.REUNITED)
        .toList();
}
@GetMapping("/reunited")
public List<LostItem> getReunitedItems() {
    return lostRepo.findAll()
        .stream()
        .filter(item -> item.getStatus() == ItemStatus.REUNITED)
        .toList();
}
}