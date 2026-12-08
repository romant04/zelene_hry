package com.tarnai.duelovky.notifications.repositories;

import com.tarnai.duelovky.notifications.entity.Notification;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.transaction.annotation.Transactional;

import java.util.Date;
import java.util.List;

@Repository
public interface NotificationRepository extends JpaRepository<Notification, Long> {
    List<Notification> findByUser_IdAndIsReadFalseOrderByCreatedAtDesc(Long userId);

    @Transactional
    @Modifying
    @Query("DELETE FROM notifications n WHERE n.notificationId = :notificationId AND n.user.id = :userId")
    int deleteByIdForUser(@Param("notificationId") Long notificationId, @Param("userId") Long userId);

    @Transactional
    @Modifying
    @Query("DELETE FROM notifications n WHERE n.user.id = :userId")
    int deleteAllForUser(@Param("userId") Long userId);

    // Removes rows that are already read (legacy) or older than the retention cutoff
    @Transactional
    @Modifying
    @Query("DELETE FROM notifications n WHERE n.isRead = true OR n.createdAt < :cutoff")
    int deleteReadOrOlderThan(@Param("cutoff") Date cutoff);
}
