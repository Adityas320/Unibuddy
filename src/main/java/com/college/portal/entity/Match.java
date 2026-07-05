package com.college.portal.entity;

import javax.persistence.*;

@Entity
@Table(name = "matches")
public class Match {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long lostItemId;
    private Long foundItemId;

    private String status; // PENDING / CONFIRMED / REJECTED

    // getters
    public Long getId() { return id; }
    public Long getLostItemId() { return lostItemId; }
    public Long getFoundItemId() { return foundItemId; }
    public String getStatus() { return status; }

    // setters
    public void setId(Long id) { this.id = id; }
    public void setLostItemId(Long lostItemId) { this.lostItemId = lostItemId; }
    public void setFoundItemId(Long foundItemId) { this.foundItemId = foundItemId; }
    public void setStatus(String status) { this.status = status; }
}