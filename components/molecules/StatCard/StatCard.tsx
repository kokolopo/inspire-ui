import type { StatCardProps } from "@/types/components";
import { cn } from "@/lib/utils";
import { Typography } from "@/components/atoms/Typography";
import styles from "./StatCard.module.css";

export function StatCard({
  title,
  subtitle,
  value,
  icon,
  trend,
  variant = "default",
  className,
}: StatCardProps) {
  return (
    <div className={cn(styles.card, styles[variant], className)}>
      <div className={styles.header}>
        {icon && <span className={styles.icon}>{icon}</span>}
        <div className={styles.info}>
          <Typography as="h3" weight="semibold" size="sm" className={styles.title}>
            {title}
          </Typography>
          {subtitle && (
            <Typography as="p" size="xs" muted className={styles.subtitle}>
              {subtitle}
            </Typography>
          )}
        </div>
      </div>
      {value !== undefined && (
        <div className={styles.valueContainer}>
          <Typography as="span" weight="bold" size="xl" className={styles.value}>
            {value}
          </Typography>
          {trend && (
            <span
              className={cn(styles.trend, {
                [styles.trendUp]: trend.direction === "up",
                [styles.trendDown]: trend.direction === "down",
              })}
            >
              {trend.direction === "up" ? "↑" : "↓"} {Math.abs(trend.value)}%
            </span>
          )}
        </div>
      )}
    </div>
  );
}
