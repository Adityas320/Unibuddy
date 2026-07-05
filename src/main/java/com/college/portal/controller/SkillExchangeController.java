package com.college.portal.controller;

import com.college.portal.entity.SkillExchangeRequest;
import com.college.portal.service.SkillExchangeService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController

@RequestMapping("/exchange")

@CrossOrigin(
    origins = {
        "http://127.0.0.1:5500",
        "http://localhost:5500"
    }
)

public class SkillExchangeController {

    @Autowired

    private SkillExchangeService service;

    // =========================
    // CREATE REQUEST
    // =========================

    @PostMapping

    public SkillExchangeRequest createRequest(

            @RequestBody SkillExchangeRequest request) {

        return service.createRequest(request);
    }

    // =========================
    // GET ALL REQUESTS
    // =========================

    @GetMapping

    public List<SkillExchangeRequest> getAllRequests() {

        return service.getAllRequests();
    }

    // =========================
    // ACCEPT REQUEST
    // =========================

    @PutMapping("/accept/{id}")

    public SkillExchangeRequest acceptRequest(

            @PathVariable Long id,

            @RequestBody SkillExchangeRequest interestedUser) {

        return service.acceptRequest(
                id,
                interestedUser);
    }
}
