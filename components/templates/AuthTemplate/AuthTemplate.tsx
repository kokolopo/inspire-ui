import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import styles from "./AuthTemplate.module.css";

interface AuthTemplateProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  className?: string;
}

export function AuthTemplate({ children, title, subtitle, className }: AuthTemplateProps) {
  return (
    <div className={styles.layout}>
      <div className={styles.left}>
        <div className={styles.branding}>
          <div className={styles.logo}>✦</div>
          <h1 className={styles.appName}>Inspire UI</h1>
          <p className={styles.tagline}>Modern Admin Dashboard</p>
        </div>
      </div>
      <div className={styles.right}>
        <div className={cn(styles.card, className)}>
          {title && <h2 className={styles.title}>{title}</h2>}
          {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
          {children}
        </div>
      </div>
    </div>
  );
}
