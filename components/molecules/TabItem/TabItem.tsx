"use client";

import type { TabItemProps } from "@/types/components";
import { cn } from "@/lib/utils";
import styles from "./TabItem.module.css";

export function TabItem({ label, icon, isActive = false, onClick, count, className }: TabItemProps) {
  return (
    <button
      type="button"
      className={cn(styles.tab, { [styles.active]: isActive }, className)}
      onClick={onClick}
    >
      {icon && <span className={styles.icon}>{icon}</span>}
      <span>{label}</span>
      {count !== undefined && <span className={styles.count}>{count}</span>}
    </button>
  );
}
