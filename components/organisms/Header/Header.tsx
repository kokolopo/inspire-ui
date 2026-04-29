"use client";

import { cn } from "@/lib/utils";
import { SearchBar } from "@/components/molecules/SearchBar";
import { Avatar } from "@/components/atoms/Avatar";
import { Icon } from "@/components/atoms/Icon";
import styles from "./Header.module.css";

interface HeaderProps {
  title?: string;
  className?: string;
}

export function Header({ title = "Dashboard", className }: HeaderProps) {
  return (
    <header className={cn(styles.header, className)}>
      <div className={styles.left}>
        <h1 className={styles.title}>{title}</h1>
      </div>
      <div className={styles.right}>
        <SearchBar placeholder="Search anything..." className={styles.search} />
        <button type="button" className={styles.iconBtn}>
          <Icon name="notification" size={20} />
          <span className={styles.notifDot} />
        </button>
        <Avatar name="Admin User" size="sm" status="online" />
      </div>
    </header>
  );
}
