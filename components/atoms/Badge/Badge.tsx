import type { BadgeProps } from "@/types/components";
import { cn } from "@/lib/utils";
import styles from "./Badge.module.css";

export function Badge({
  variant = "default",
  size = "sm",
  children,
  dot = false,
  className,
}: BadgeProps) {
  return (
    <span className={cn(styles.badge, styles[variant], styles[size], className)}>
      {dot && <span className={styles.dot} />}
      {children}
    </span>
  );
}
