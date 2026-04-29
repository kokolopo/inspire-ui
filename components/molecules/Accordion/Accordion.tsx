"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Icon } from "@/components/atoms/Icon";
import styles from "./Accordion.module.css";

/* ─── AccordionItem Props ─── */
export interface AccordionItemData {
  /** Unique key */
  id: string;
  /** Icon name from Icon component */
  icon?: string;
  /** Title displayed in the header (rendered uppercase) */
  title: string;
  /** Subtitle shown below header when collapsed */
  subtitle?: string;
  /** Content rendered when expanded */
  children: ReactNode;
  /** Start expanded */
  defaultOpen?: boolean;
}

/* ─── Accordion Props ─── */
export interface AccordionProps {
  /** Array of accordion items */
  items: AccordionItemData[];
  /** Allow multiple items open at once */
  multiple?: boolean;
  /** Additional CSS class */
  className?: string;
}

/* ─── Accordion ─── */
export function Accordion({ items, multiple = false, className }: AccordionProps) {
  const [openIds, setOpenIds] = useState<Set<string>>(() => {
    const initial = new Set<string>();
    items.forEach((item) => {
      if (item.defaultOpen) initial.add(item.id);
    });
    return initial;
  });

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(multiple ? prev : []);
      if (prev.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  return (
    <div className={cn(styles.accordion, className)}>
      {items.map((item) => {
        const isOpen = openIds.has(item.id);

        return (
          <div
            key={item.id}
            className={cn(styles.item, { [styles.itemOpen]: isOpen })}
          >
            {/* Header */}
            <button
              type="button"
              className={styles.header}
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
            >
              <div className={styles.headerLeft}>
                {item.icon && (
                  <span className={styles.headerIcon}>
                    <Icon name={item.icon} size={22} />
                  </span>
                )}
                <span className={styles.headerTitle}>{item.title}</span>
              </div>
              <span className={cn(styles.chevron, { [styles.chevronOpen]: isOpen })}>
                <Icon name="chevronDown" size={22} />
              </span>
            </button>

            {/* Content Panel */}
            <div className={cn(styles.panel, { [styles.panelOpen]: isOpen })}>
              <div className={styles.panelInner}>
                {item.children}
              </div>
              {item.subtitle && (
                <p className={styles.subtitle}>{item.subtitle}</p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
