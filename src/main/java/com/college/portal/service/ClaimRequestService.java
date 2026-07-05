package com.college.portal.service;

import com.college.portal.entity.ClaimRequest;
import com.college.portal.entity.RequestType;

import java.util.List;

public interface ClaimRequestService {

    ClaimRequest createRequest(Long lostItemId,
                               Long foundItemId,
                               String name,
                               String contact,
                               RequestType type,
                               String email);

    List<ClaimRequest> getMyRequests(String email);

    ClaimRequest respondToRequest(Long requestId, String action);
}
