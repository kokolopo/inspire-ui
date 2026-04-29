"use client";

import Link from "next/link";
import type { MenuItemProps } from "@/types/components";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/atoms/Icon";
import styles from "./MenuItem.module.css";

export function MenuItem({
  label,
  icon,
  badge,
  onClick,
  href,
  isActive = false,
  className,
}: MenuItemProps) {
  const content = (
    <>
      {icon && <span className={styles.icon}>{icon}</span>}
      <span className={styles.label}>{label}</span>
      {badge && <span className={styles.badge}>{badge}</span>}
      <Icon name="chevronRight" size={16} className={styles.chevron} />
    </>
  );

  const classes = cn(styles.menuItem, { [styles.active]: isActive }, className);

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} onClick={onClick}>
      {content}
    </button>
  );
}
