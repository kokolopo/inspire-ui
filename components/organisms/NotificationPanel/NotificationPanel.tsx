"use client";

import { cn } from "@/lib/utils";
import { NotificationItem } from "@/components/molecules/NotificationItem";
import { Typography } from "@/components/atoms/Typography";
import styles from "./NotificationPanel.module.css";

interface Notification {
  id: string;
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  avatar?: string;
}

interface NotificationPanelProps {
  notifications: Notification[];
  onItemClick?: (id: string) => void;
  className?: string;
}

export function NotificationPanel({ notifications, onItemClick, className }: NotificationPanelProps) {
  return (
    <div className={cn(styles.panel, className)}>
      <div className={styles.header}>
        <Typography as="h3" weight="semibold" size="sm">Notifications</Typography>
        <span className={styles.count}>{notifications.filter((n) => !n.read).length} new</span>
      </div>
      <div className={styles.list}>
        {notifications.map((n) => (
          <NotificationItem key={n.id} {...n} onClick={() => onItemClick?.(n.id)} />
        ))}
      </div>
    </div>
  );
}
