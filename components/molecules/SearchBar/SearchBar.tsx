"use client";

import type { SearchBarProps } from "@/types/components";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/atoms/Icon";
import styles from "./SearchBar.module.css";

export function SearchBar({
  placeholder = "Search...",
  value,
  onChange,
  onSearch,
  className,
}: SearchBarProps) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && onSearch) {
      onSearch((e.target as HTMLInputElement).value);
    }
  };

  return (
    <div className={cn(styles.searchBar, className)}>
      <Icon name="search" size={18} className={styles.icon} />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        onKeyDown={handleKeyDown}
        className={styles.input}
      />
    </div>
  );
}
