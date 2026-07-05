package com.college.portal.repository;

import com.college.portal.entity.ClaimRequest;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface ClaimRequestRepository extends JpaRepository<ClaimRequest, Long> {

    boolean existsByLostItemIdAndFoundItemIdAndRequesterId(
        Long lostItemId,
        Long foundItemId,
        Long requesterId
    );

    List<ClaimRequest> findByRequesterId(Long userId);
}
