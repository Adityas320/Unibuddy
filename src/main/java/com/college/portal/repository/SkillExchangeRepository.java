package com.college.portal.repository;

import com.college.portal.entity.SkillExchangeRequest;

import org.springframework.data.jpa.repository.JpaRepository;

public interface SkillExchangeRepository
        extends JpaRepository<SkillExchangeRequest, Long> {
}
