"use client";

import { useState, useMemo, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/atoms/Icon";
import { useClickOutside } from "@/hooks/useClickOutside";
import styles from "./DropdownMenu.module.css";

/* ─── Types ─── */

export interface DropdownItem {
  /** Unique key */
  id: string;
  /** Display label */
  label: string;
  /** Icon name from Icon component */
  icon?: string;
  /** Badge text (e.g. count) */
  badge?: string;
  /** Is this item currently selected/checked */
  selected?: boolean;
  /** Is this item disabled */
  disabled?: boolean;
  /** Variant for styling (e.g. danger for destructive actions) */
  variant?: "default" | "danger";
  /** Click handler */
  onClick?: () => void;
}

export interface DropdownGroup {
  /** Group label (rendered uppercase) */
  label: string;
  /** Items in this group */
  items: DropdownItem[];
}

export interface DropdownMenuProps {
  /** Placeholder text for the trigger button */
  placeholder?: string;
  /** Custom trigger element (overrides placeholder) */
  trigger?: ReactNode;
  /** Grouped items */
  groups: DropdownGroup[];
  /** Enable search filter */
  searchable?: boolean;
  /** Search placeholder */
  searchPlaceholder?: string;
  /** Alignment */
  align?: "left" | "right";
  /** Visual variant */
  variant?: "default" | "primary" | "outline" | "ghost";
  /** Size */
  size?: "sm" | "md" | "lg";
  /** Additional class */
  className?: string;
}

/* ─── Component ─── */

export function DropdownMenu({
  placeholder = "Select an Option",
  trigger,
  groups,
  searchable = true,
  searchPlaceholder = "Search...",
  align = "left",
  variant = "default",
  size = "md",
  className,
}: DropdownMenuProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState("");
  const ref = useClickOutside<HTMLDivElement>(() => setIsOpen(false));

  // Filter items by search
  const filteredGroups = useMemo(() => {
    if (!search.trim()) return groups;
    const q = search.toLowerCase();
    return groups
      .map((g) => ({
        ...g,
        items: g.items.filter((item) => item.label.toLowerCase().includes(q)),
      }))
      .filter((g) => g.items.length > 0);
  }, [groups, search]);

  const handleItemClick = (item: DropdownItem) => {
    item.onClick?.();
    if (!item.disabled) {
      setIsOpen(false);
      setSearch("");
    }
  };

  return (
    <div ref={ref} className={cn(styles.wrapper, className)}>
      {/* Trigger */}
      <button
        type="button"
        className={cn(styles.trigger, styles[`trigger_${variant}`], styles[`trigger_${size}`], {
          [styles.triggerOpen]: isOpen,
        })}
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-haspopup="listbox"
      >
        {trigger || (
          <>
            <span className={styles.triggerText}>{placeholder}</span>
            <span className={cn(styles.triggerChevron, { [styles.triggerChevronOpen]: isOpen })}>
              <Icon name="chevronDown" size={size === "sm" ? 14 : size === "lg" ? 20 : 18} />
            </span>
          </>
        )}
      </button>

      {/* Dropdown Panel */}
      {isOpen && (
        <div className={cn(styles.panel, styles[align])} role="listbox">
          {/* Search */}
          {searchable && (
            <div className={styles.searchWrapper}>
              <Icon name="search" size={16} className={styles.searchIcon} />
              <input
                type="text"
                className={styles.searchInput}
                placeholder={searchPlaceholder}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                autoFocus
              />
            </div>
          )}

          {/* Groups */}
          <div className={styles.groups}>
            {filteredGroups.map((group, gi) => (
              <div key={group.label} className={styles.group}>
                {gi > 0 && <div className={styles.divider} />}
                <span className={styles.groupLabel}>{group.label}</span>
                {group.items.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    className={cn(styles.item, {
                      [styles.itemSelected]: !!item.selected,
                      [styles.itemDisabled]: !!item.disabled,
                      [styles.itemDanger]: item.variant === "danger",
                    })}
                    onClick={() => handleItemClick(item)}
                    disabled={item.disabled}
                    role="option"
                    aria-selected={item.selected}
                  >
                    {/* Left: icon or checkmark */}
                    <span className={styles.itemIcon}>
                      {item.selected ? (
                        <Icon name="check" size={16} />
                      ) : item.icon ? (
                        <Icon name={item.icon} size={16} />
                      ) : (
                        <span className={styles.itemIconPlaceholder} />
                      )}
                    </span>

                    {/* Label */}
                    <span className={styles.itemLabel}>{item.label}</span>

                    {/* Badge */}
                    {item.badge && (
                      <span className={styles.itemBadge}>{item.badge}</span>
                    )}
                  </button>
                ))}
              </div>
            ))}

            {filteredGroups.length === 0 && (
              <div className={styles.empty}>No results found</div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
