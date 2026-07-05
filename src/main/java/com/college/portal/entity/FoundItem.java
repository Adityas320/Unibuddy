package com.college.portal.entity;

import javax.persistence.*;
import java.time.LocalDate;

@Entity
@Table(name = "found_items")
public class FoundItem {
    @Transient
public String getUserEmail() {
    return user != null ? user.getEmail() : null;
}

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String name;
    private String description;
    private String location;
    private String category;

    private String imageUrl;

    private LocalDate date;

    @Enumerated(EnumType.STRING)
    private ItemStatus status;

    @ManyToOne
    private User user;

    // getters & setters

    public Long getId() { return id; }

    public String getName() { return name; }

    public String getDescription() { return description; }

    public String getLocation() { return location; }

    public String getCategory() { return category; }

    public String getImageUrl() { return imageUrl; }

    public LocalDate getDate() { return date; }

    public ItemStatus getStatus() { return status; }

    public User getUser() { return user; }

    public void setId(Long id) { this.id = id; }

    public void setName(String name) { this.name = name; }

    public void setDescription(String description) { this.description = description; }

    public void setLocation(String location) { this.location = location; }

    public void setCategory(String category) { this.category = category; }

    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    public void setDate(LocalDate date) { this.date = date; }

    public void setStatus(ItemStatus status) { this.status = status; }

    public void setUser(User user) { this.user = user; }
}