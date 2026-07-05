package com.college.portal.service;

import com.college.portal.entity.SkillExchangeRequest;
import com.college.portal.repository.SkillExchangeRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service

public class SkillExchangeService {

    @Autowired

    private SkillExchangeRepository repository;

    // =========================
    // CREATE REQUEST
    // =========================

    public SkillExchangeRequest createRequest(
            SkillExchangeRequest request) {

        request.setStatus("PUBLISHED");

        return repository.save(request);
    }

    // =========================
    // GET ALL REQUESTS
    // =========================

    public List<SkillExchangeRequest> getAllRequests() {

        return repository.findAll();
    }

    // =========================
    // ACCEPT REQUEST
    // =========================

    public SkillExchangeRequest acceptRequest(

            Long id,

            SkillExchangeRequest interestedUser) {

        SkillExchangeRequest request =
                repository.findById(id).orElseThrow();

        request.setInterestedUserName(
                interestedUser.getInterestedUserName());

        request.setInterestedUserPhone(
                interestedUser.getInterestedUserPhone());

        request.setStatus("ACCEPTED");

        return repository.save(request);
    }
}
