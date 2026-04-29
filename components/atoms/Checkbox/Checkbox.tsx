"use client";

import { useRef, useEffect } from "react";
import type { CheckboxProps } from "@/types/components";
import { cn } from "@/lib/utils";
import styles from "./Checkbox.module.css";

export function Checkbox({
  checked = false,
  indeterminate = false,
  onChange,
  disabled = false,
  label,
  className,
}: CheckboxProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.indeterminate = indeterminate;
    }
  }, [indeterminate]);

  return (
    <label className={cn(styles.wrapper, { [styles.disabled]: disabled }, className)}>
      <input
        ref={inputRef}
        type="checkbox"
        checked={checked}
        disabled={disabled}
        onChange={(e) => onChange?.(e.target.checked)}
        className={styles.input}
      />
      <span className={cn(styles.checkmark, { [styles.checked]: checked, [styles.indeterminate]: indeterminate })}>
        {checked && (
          <svg viewBox="0 0 12 10" fill="none" className={styles.icon}>
            <path d="M1 5L4.5 8.5L11 1.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
        {indeterminate && !checked && (
          <svg viewBox="0 0 12 2" fill="none" className={styles.icon}>
            <path d="M1 1H11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
          </svg>
        )}
      </span>
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
}
