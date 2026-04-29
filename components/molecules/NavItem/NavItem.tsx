"use client";

import { useState } from "react";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/atoms/Icon";
import styles from "./NavItem.module.css";

interface NavSubItem {
  label: string;
  href: string;
}

interface NavItemProps {
  label: string;
  href: string;
  icon?: ReactNode;
  isActive?: boolean;
  badge?: string | number;
  onClick?: () => void;
  children?: readonly NavSubItem[];
  collapsed?: boolean;
  className?: string;
}

export function NavItem({
  label,
  href,
  icon,
  isActive = false,
  badge,
  onClick,
  children,
  collapsed = false,
  className,
}: NavItemProps) {
  const [expanded, setExpanded] = useState(isActive && !!children);

  const hasChildren = children && children.length > 0;

  // If has children, toggle submenu instead of navigating
  const handleClick = () => {
    if (hasChildren && !collapsed) {
      setExpanded(!expanded);
    }
    onClick?.();
  };

  // Main nav link or button
  const mainElement = hasChildren ? (
    <button
      type="button"
      className={cn(styles.navItem, { [styles.active]: isActive }, className)}
      onClick={handleClick}
    >
      {icon && <span className={styles.icon}>{icon}</span>}
      {!collapsed && <span className={styles.label}>{label}</span>}
      {!collapsed && badge !== undefined && (
        <span className={styles.badge}>{badge}</span>
      )}
      {!collapsed && (
        <Icon
          name="chevronDown"
          size={16}
          className={cn(styles.chevron, { [styles.chevronOpen]: expanded })}
        />
      )}
    </button>
  ) : (
    <Link
      href={href}
      className={cn(styles.navItem, { [styles.active]: isActive }, className)}
      onClick={onClick}
    >
      {icon && <span className={styles.icon}>{icon}</span>}
      {!collapsed && <span className={styles.label}>{label}</span>}
      {!collapsed && badge !== undefined && (
        <span className={styles.badge}>{badge}</span>
      )}
      {!collapsed && <Icon name="chevronRight" size={16} className={styles.chevron} />}
    </Link>
  );

  return (
    <div className={styles.navGroup}>
      {mainElement}

      {/* Sub-menu */}
      {hasChildren && !collapsed && expanded && (
        <div className={styles.subMenu}>
          {children.map((child) => (
            <Link
              key={child.href}
              href={child.href}
              className={styles.subItem}
            >
              <span className={styles.subDot} />
              <span>{child.label}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
