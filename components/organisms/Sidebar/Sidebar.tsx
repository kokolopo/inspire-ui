"use client";

import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/atoms/Icon";
import { NavItem } from "@/components/molecules/NavItem";
import { UserInfo } from "@/components/molecules/UserInfo";
import { Avatar } from "@/components/atoms/Avatar";
import { NAV_ITEMS } from "@/lib/constants";
import styles from "./Sidebar.module.css";

interface SidebarProps {
  collapsed?: boolean;
  onToggle?: () => void;
  className?: string;
}

export function Sidebar({ collapsed = false, onToggle, className }: SidebarProps) {
  const pathname = usePathname();

  return (
    <>
      {/* Sidebar */}
      <aside className={cn(styles.sidebar, { [styles.collapsed]: collapsed }, className)}>
        {/* Logo */}
        <div className={styles.logo}>
          <div className={styles.logoIcon}>✦</div>
          {!collapsed && <span className={styles.logoText}>Inspire UI</span>}
        </div>

        {/* Toggle Button */}
        <button
          type="button"
          className={styles.toggleBtn}
          onClick={onToggle}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
        >
          <Icon name={collapsed ? "chevronRight" : "chevronDown"} size={16} />
        </button>

        {/* Navigation */}
        <nav className={styles.nav}>
          {NAV_ITEMS.map((item) => (
            <NavItem
              key={item.href}
              label={item.label}
              href={item.href}
              icon={<Icon name={item.icon} size={20} />}
              isActive={pathname === item.href || pathname.startsWith(item.href + "/")}
              collapsed={collapsed}
              children={"children" in item ? item.children : undefined}
            />
          ))}
        </nav>

        {/* User Info */}
        <div className={styles.footer}>
          {collapsed ? (
            <Avatar name="Admin User" size="sm" status="online" />
          ) : (
            <UserInfo name="Admin User" email="admin@inspire.ui" role="Administrator" />
          )}
        </div>
      </aside>

      {/* Overlay for mobile when expanded */}
      {!collapsed && (
        <div className={styles.overlay} onClick={onToggle} aria-hidden="true" />
      )}
    </>
  );
}
