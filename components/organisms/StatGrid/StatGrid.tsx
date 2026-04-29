import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { StatCard } from "@/components/molecules/StatCard";
import type { StatCardProps } from "@/types/components";
import styles from "./StatGrid.module.css";

interface StatGridProps {
  items: StatCardProps[];
  columns?: 2 | 3 | 4;
  className?: string;
}

export function StatGrid({ items, columns = 4, className }: StatGridProps) {
  return (
    <div className={cn(styles.grid, styles[`cols${columns}`], className)}>
      {items.map((item, index) => (
        <StatCard key={index} {...item} />
      ))}
    </div>
  );
}
