"use client";

import type { NavItemProps } from "@/types/components";
import { NavItem } from "@/components/molecules/NavItem";
import { cn } from "@/lib/utils";
import styles from "./NavigationMenu.module.css";

interface NavigationMenuProps {
  items: NavItemProps[];
  className?: string;
}

export function NavigationMenu({ items, className }: NavigationMenuProps) {
  return (
    <nav className={cn(styles.menu, className)}>
      {items.map((item) => (
        <NavItem key={item.href} {...item} />
      ))}
    </nav>
  );
}
