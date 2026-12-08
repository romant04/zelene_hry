package com.tarnai.duelovky.notifications.services;

import com.tarnai.duelovky.notifications.dto.NotificationDto;
import com.tarnai.duelovky.notifications.dto.NotificationInputDto;
import com.tarnai.duelovky.notifications.entity.Notification;
import com.tarnai.duelovky.notifications.repositories.NotificationRepository;
import com.tarnai.duelovky.users.entity.Account;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.time.Instant;
import java.util.Date;
import java.util.List;

@Service
public class NotificationService {
    // Unread notifications older than this are dropped by the cleanup job
    private static final Duration RETENTION = Duration.ofDays(30);

    private final NotificationRepository notificationRepository;

    @Autowired
    public NotificationService(NotificationRepository notificationRepository) {
        this.notificationRepository = notificationRepository;
    }

    public NotificationDto createNotification(NotificationInputDto notificationInputDto, Account user) {
        return new NotificationDto(notificationRepository.save(new Notification(user, notificationInputDto)));
    }

    public List<NotificationDto> getAllUserNotifications(Account user) {
        return notificationRepository.findByUser_IdAndIsReadFalseOrderByCreatedAtDesc(user.getId()).stream()
                .map(NotificationDto::new)
                .toList();
    }

    // Read notifications are never shown again, so acknowledging deletes the row instead of keeping it forever
    public boolean acknowledgeNotification(Long notificationId, Account user) {
        return notificationRepository.deleteByIdForUser(notificationId, user.getId()) > 0;
    }

    public void acknowledgeAllNotificationsForUser(Account user) {
        notificationRepository.deleteAllForUser(user.getId());
    }

    // Hourly; also purges rows marked read before acknowledging started deleting them
    @Scheduled(fixedRate = 60 * 60 * 1000, initialDelay = 60 * 1000)
    public void cleanupNotifications() {
        notificationRepository.deleteReadOrOlderThan(Date.from(Instant.now().minus(RETENTION)));
    }
}
