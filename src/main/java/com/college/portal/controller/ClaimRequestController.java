package com.college.portal.controller;

import com.college.portal.entity.*;
import com.college.portal.service.ClaimRequestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import javax.servlet.http.HttpServletRequest;
import java.util.Map;

@RestController
@RequestMapping("/requests")
public class ClaimRequestController {

    @Autowired
    private ClaimRequestService service;

    @PostMapping
public ClaimRequest create(@RequestBody Map<String, Object> body,
                           HttpServletRequest request) {

    String email = (String) request.getAttribute("email");

    Long lostItemId = body.get("lostItemId") != null
            ? Long.valueOf(body.get("lostItemId").toString())
            : null;

    Long foundItemId = body.get("foundItemId") != null
            ? Long.valueOf(body.get("foundItemId").toString())
            : null;

    return service.createRequest(
            lostItemId,
            foundItemId,
            body.get("name").toString(),
            body.get("contact").toString(),
            RequestType.valueOf(body.get("type").toString()),
            email
    );
}

    @GetMapping
    public Object myRequests(HttpServletRequest request) {
        String email = (String) request.getAttribute("email");
        return service.getMyRequests(email);
    }

    @PutMapping("/{id}")
    public ClaimRequest respond(@PathVariable Long id,
                               @RequestParam String action) {

        return service.respondToRequest(id, action);
    }
}
