package com.college.portal.entity;

import javax.persistence.*;

@Entity
public class Notification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String message;

    private String email; // receiver

    private boolean seen = false;

    // getters
    public Long getId() { return id; }
    public String getMessage() { return message; }
    public String getEmail() { return email; }
    public boolean isSeen() { return seen; }

    // setters
    public void setId(Long id) { this.id = id; }
    public void setMessage(String message) { this.message = message; }
    public void setEmail(String email) { this.email = email; }
    public void setSeen(boolean seen) { this.seen = seen; }
}
