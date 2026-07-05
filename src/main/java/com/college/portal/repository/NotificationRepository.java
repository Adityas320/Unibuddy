package com.college.portal.repository;

import com.college.portal.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface NotificationRepository extends JpaRepository<Notification, Long> {
    long countByEmailAndSeenFalse(String email);
    List<Notification> findByEmail(String email);
}