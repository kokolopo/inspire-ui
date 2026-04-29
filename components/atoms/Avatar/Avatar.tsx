import type { AvatarProps } from "@/types/components";
import { cn } from "@/lib/utils";
import { getInitials } from "@/lib/utils";
import styles from "./Avatar.module.css";

export function Avatar({
  src,
  alt,
  name,
  size = "md",
  status,
  className,
}: AvatarProps) {
  return (
    <div className={cn(styles.avatar, styles[size], className)}>
      {src ? (
        <img src={src} alt={alt || name || "Avatar"} className={styles.image} />
      ) : (
        <span className={styles.initials}>
          {name ? getInitials(name) : "?"}
        </span>
      )}
      {status && <span className={cn(styles.status, styles[status])} />}
    </div>
  );
}
