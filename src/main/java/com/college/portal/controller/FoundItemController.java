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
@RequestMapping("/found-items")
public class FoundItemController {

    @Autowired
    private FoundItemRepository foundRepo;

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private FileStorageService fileStorageService;

    // ✅ CREATE FOUND ITEM (WITH IMAGE)
    @PostMapping(consumes = "multipart/form-data")
    public FoundItem addFound(
            @RequestParam("name") String name,
            @RequestParam("description") String description,
            @RequestParam("location") String location,
            @RequestParam("category") String category,
            @RequestParam("file") MultipartFile file,
            HttpServletRequest request) {

        String email = (String) request.getAttribute("email");

        User user = userRepo.findByEmail(email).orElseThrow();

        String imageUrl = fileStorageService.saveFile(file);

        FoundItem item = new FoundItem();
        item.setName(name);
        item.setDescription(description);
        item.setLocation(location);
        item.setCategory(category);
        item.setImageUrl(imageUrl);
        item.setDate(LocalDate.now());
        item.setStatus(ItemStatus.FOUND);
        item.setUser(user);

        return foundRepo.save(item);
    }

    // ✅ GET ALL FOUND ITEMS
@GetMapping
public List<FoundItem> getAll() {
    return foundRepo.findAll()
        .stream()
        .filter(item -> item.getStatus() != ItemStatus.REUNITED)
        .toList();
}
@GetMapping("/reunited")
public List<FoundItem> getReunitedItems() {
    return foundRepo.findAll()
        .stream()
        .filter(item -> item.getStatus() == ItemStatus.REUNITED)
        .toList();
}
}