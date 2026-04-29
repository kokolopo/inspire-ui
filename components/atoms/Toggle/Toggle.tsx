"use client";

import type { ToggleProps } from "@/types/components";
import { cn } from "@/lib/utils";
import styles from "./Toggle.module.css";

export function Toggle({
  checked = false,
  onChange,
  size = "md",
  disabled = false,
  label,
  className,
}: ToggleProps) {
  return (
    <label className={cn(styles.wrapper, { [styles.disabled]: disabled }, className)}>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        className={cn(styles.toggle, styles[size], {
          [styles.checked]: checked,
        })}
        onClick={() => onChange?.(!checked)}
      >
        <span className={styles.statusText}>
          {checked ? "ON" : "OFF"}
        </span>
        <span className={styles.thumb} />
      </button>
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
}
