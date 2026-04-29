"use client";

import { useState, useRef } from "react";
import type { TooltipProps } from "@/types/components";
import { cn } from "@/lib/utils";
import styles from "./Tooltip.module.css";

export function Tooltip({
  content,
  children,
  position = "top",
  delay = 300,
  className,
}: TooltipProps) {
  const [visible, setVisible] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = () => {
    timeoutRef.current = setTimeout(() => setVisible(true), delay);
  };

  const hide = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setVisible(false);
  };

  return (
    <div
      className={cn(styles.wrapper, className)}
      onMouseEnter={show}
      onMouseLeave={hide}
      onFocus={show}
      onBlur={hide}
    >
      {children}
      {visible && (
        <div className={cn(styles.tooltip, styles[position])} role="tooltip">
          {content}
        </div>
      )}
    </div>
  );
}
