package com.college.portal.service.impl;

import com.college.portal.entity.*;
import com.college.portal.repository.*;
import com.college.portal.service.ClaimRequestService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ClaimRequestServiceImpl implements ClaimRequestService {

    @Autowired
    private ClaimRequestRepository requestRepo;

    @Autowired
    private UserRepository userRepo;

    @Autowired
    private LostItemRepository lostRepo;

    @Autowired
    private FoundItemRepository foundRepo;

    @Override
    public ClaimRequest createRequest(Long lostItemId, Long foundItemId,
                                      String name, String contact,
                                      RequestType type, String email) {

        User user = userRepo.findByEmail(email).orElseThrow();
boolean exists = requestRepo.findAll().stream()
    .anyMatch(r ->
        r.getRequester().getId().equals(user.getId()) &&
        (
            (lostItemId != null && lostItemId.equals(r.getLostItemId())) ||
            (foundItemId != null && foundItemId.equals(r.getFoundItemId()))
        )
    );

if (exists) {
    throw new RuntimeException("Request already exists");
}

        // ✅ VALIDATION FIRST
if (lostItemId == null && foundItemId == null) {
    throw new RuntimeException("Invalid request");
}

if (type == RequestType.FOUND_TO_LOST && lostItemId == null) {
    throw new RuntimeException("Lost item ID required");
}

if (type == RequestType.LOST_TO_FOUND && foundItemId == null) {
    throw new RuntimeException("Found item ID required");
}

// ✅ THEN CREATE OBJECT
ClaimRequest req = new ClaimRequest();
req.setLostItemId(lostItemId);
req.setFoundItemId(foundItemId);
req.setRequesterName(name);
req.setRequesterContact(contact);
req.setType(type);
req.setStatus(RequestStatus.PENDING);
req.setRequester(user);

if (type == RequestType.LOST_TO_FOUND) {
    if (foundItemId == null) {
        throw new RuntimeException("Found item ID required");
    }
}
        return requestRepo.save(req);
    }

    @Override
public List<ClaimRequest> getMyRequests(String email) {

    User user = userRepo.findByEmail(email).orElseThrow();

    return requestRepo.findAll().stream()
            .filter(req -> {

                // ✅ requester
                if (req.getRequester().getId().equals(user.getId())) {
                    return true;
                }

                // ✅ lost item owner
                if (req.getLostItemId() != null) {
                    LostItem lost = lostRepo.findById(req.getLostItemId()).orElse(null);
                    if (lost != null && lost.getUser().getId().equals(user.getId())) {
                        return true;
                    }
                }

                // ✅ found item owner
                if (req.getFoundItemId() != null) {
                    FoundItem found = foundRepo.findById(req.getFoundItemId()).orElse(null);
                    if (found != null && found.getUser().getId().equals(user.getId())) {
                        return true;
                    }
                }

                return false;
            })
            .toList();
}

   @Override
public ClaimRequest respondToRequest(Long id, String action) {

    ClaimRequest req = requestRepo.findById(id).orElseThrow();

    if (action.equalsIgnoreCase("accept")) {

        req.setStatus(RequestStatus.ACCEPTED);

        if (req.getLostItemId() != null) {
            LostItem lost = lostRepo.findById(req.getLostItemId()).orElseThrow();
            lost.setStatus(ItemStatus.REUNITED);
            lostRepo.save(lost);
        }

        if (req.getFoundItemId() != null) {
            FoundItem found = foundRepo.findById(req.getFoundItemId()).orElseThrow();
            found.setStatus(ItemStatus.REUNITED);
            foundRepo.save(found);
        }

    } else {
        req.setStatus(RequestStatus.REJECTED);
    }

    return requestRepo.save(req);
}
}