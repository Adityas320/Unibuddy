package com.college.portal.entity;

import javax.persistence.*;

@Entity
@Table(name = "skill_exchange_requests")

public class SkillExchangeRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private Long id;

    // =========================
    // REQUEST OWNER
    // =========================

    private String requesterName;

    private String requesterPhone;

    // =========================
    // SKILLS
    // =========================

    private String skillOffered;

    private String skillWanted;

    @Column(length = 1000)

    private String description;

    // =========================
    // INTERESTED USER
    // =========================

    private String interestedUserName;

    private String interestedUserPhone;

    // =========================
    // STATUS
    // =========================

    private String status;

    // =========================
    // GETTERS & SETTERS
    // =========================

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getRequesterName() {
        return requesterName;
    }

    public void setRequesterName(String requesterName) {
        this.requesterName = requesterName;
    }

    public String getRequesterPhone() {
        return requesterPhone;
    }

    public void setRequesterPhone(String requesterPhone) {
        this.requesterPhone = requesterPhone;
    }

    public String getSkillOffered() {
        return skillOffered;
    }

    public void setSkillOffered(String skillOffered) {
        this.skillOffered = skillOffered;
    }

    public String getSkillWanted() {
        return skillWanted;
    }

    public void setSkillWanted(String skillWanted) {
        this.skillWanted = skillWanted;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getInterestedUserName() {
        return interestedUserName;
    }

    public void setInterestedUserName(String interestedUserName) {
        this.interestedUserName = interestedUserName;
    }

    public String getInterestedUserPhone() {
        return interestedUserPhone;
    }

    public void setInterestedUserPhone(String interestedUserPhone) {
        this.interestedUserPhone = interestedUserPhone;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }
}