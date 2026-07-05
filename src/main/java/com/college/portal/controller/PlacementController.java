package com.college.portal.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
public class PlacementController {

    @GetMapping("/placements")
    public Map<String, String> getPlacements() {

        Map<String, String> response = new HashMap<>();
        response.put("message", "Placement updates coming soon");

        return response;
    }
}
