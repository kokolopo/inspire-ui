"use client";

import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Sidebar } from "@/components/organisms/Sidebar";
import { Header } from "@/components/organisms/Header";
import styles from "./DashboardTemplate.module.css";

interface DashboardTemplateProps {
  children: ReactNode;
  title?: string;
  className?: string;
}

export function DashboardTemplate({ children, title, className }: DashboardTemplateProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className={styles.layout}>
      <Sidebar collapsed={collapsed} onToggle={() => setCollapsed(!collapsed)} />
      <div className={cn(styles.main, { [styles.mainCollapsed]: collapsed })}>
        <Header title={title} />
        <main className={cn(styles.content, className)}>{children}</main>
      </div>
    </div>
  );
}
