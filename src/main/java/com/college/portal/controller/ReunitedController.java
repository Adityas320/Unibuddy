package com.college.portal.controller;

import com.college.portal.entity.FoundItem;
import com.college.portal.entity.LostItem;
import com.college.portal.entity.ItemStatus;

import com.college.portal.repository.FoundItemRepository;
import com.college.portal.repository.LostItemRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
public class ReunitedController {

    @Autowired
    private LostItemRepository lostRepo;

    @Autowired
    private FoundItemRepository foundRepo;

    @GetMapping("/reunited-items")
    public List<Object> getAllReunited() {

        List<LostItem> lost = lostRepo.findAll()
                .stream()
                .filter(item -> item.getStatus() == ItemStatus.REUNITED)
                .toList();

        List<FoundItem> found = foundRepo.findAll()
                .stream()
                .filter(item -> item.getStatus() == ItemStatus.REUNITED)
                .toList();

        List<Object> result = new java.util.ArrayList<>();
        result.addAll(lost);
        result.addAll(found);

        return result;
    }
}
