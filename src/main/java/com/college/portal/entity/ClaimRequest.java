package com.college.portal.entity;

import javax.persistence.*;

@Entity
public class ClaimRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private Long lostItemId;
    private Long foundItemId;

    private String requesterName;
    private String requesterContact;

    @Enumerated(EnumType.STRING)
    private RequestType type;

    @Enumerated(EnumType.STRING)
    private RequestStatus status;

    @ManyToOne
    private User requester;

    // getters & setters

    public Long getId() { return id; }

    public Long getLostItemId() { return lostItemId; }

    public Long getFoundItemId() { return foundItemId; }

    public String getRequesterName() { return requesterName; }

    public String getRequesterContact() { return requesterContact; }

    public RequestType getType() { return type; }

    public RequestStatus getStatus() { return status; }

    public User getRequester() { return requester; }

    public void setId(Long id) { this.id = id; }

    public void setLostItemId(Long lostItemId) { this.lostItemId = lostItemId; }

    public void setFoundItemId(Long foundItemId) { this.foundItemId = foundItemId; }

    public void setRequesterName(String requesterName) { this.requesterName = requesterName; }

    public void setRequesterContact(String requesterContact) { this.requesterContact = requesterContact; }

    public void setType(RequestType type) { this.type = type; }

    public void setStatus(RequestStatus status) { this.status = status; }

    public void setRequester(User requester) { this.requester = requester; }
}
