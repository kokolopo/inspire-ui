import type { NotificationItemProps } from "@/types/components";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/atoms/Avatar";
import styles from "./NotificationItem.module.css";

export function NotificationItem({ title, message, timestamp, read, avatar, onClick, className }: NotificationItemProps) {
  return (
    <button type="button" className={cn(styles.item, { [styles.unread]: !read }, className)} onClick={onClick}>
      <Avatar src={avatar} name={title} size="sm" />
      <div className={styles.content}>
        <p className={styles.title}>{title}</p>
        <p className={styles.message}>{message}</p>
        <span className={styles.timestamp}>{timestamp}</span>
      </div>
      {!read && <span className={styles.dot} />}
    </button>
  );
}
