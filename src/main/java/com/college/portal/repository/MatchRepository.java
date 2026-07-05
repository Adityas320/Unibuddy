package com.college.portal.repository;

import com.college.portal.entity.Match;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MatchRepository extends JpaRepository<Match, Long> {
    boolean existsByLostItemIdAndFoundItemId(Long lostItemId, Long foundItemId);
}