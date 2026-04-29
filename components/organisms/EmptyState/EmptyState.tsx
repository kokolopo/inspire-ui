import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/atoms/Button";
import { Typography } from "@/components/atoms/Typography";
import styles from "./EmptyState.module.css";

interface EmptyStateProps {
  illustration?: ReactNode;
  title: string;
  description?: string;
  action?: { label: string; onClick: () => void };
  className?: string;
}

export function EmptyState({ illustration, title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cn(styles.empty, className)}>
      {illustration && <div className={styles.illustration}>{illustration}</div>}
      <Typography as="h3" weight="semibold" size="lg">{title}</Typography>
      {description && <Typography as="p" muted size="sm">{description}</Typography>}
      {action && <Button variant="primary" onClick={action.onClick}>{action.label}</Button>}
    </div>
  );
}
