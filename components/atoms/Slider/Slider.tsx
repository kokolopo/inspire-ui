"use client";

import type { SliderProps } from "@/types/components";
import { cn } from "@/lib/utils";
import styles from "./Slider.module.css";

export function Slider({
  min = 0,
  max = 100,
  step = 1,
  value,
  defaultValue = 50,
  onChange,
  disabled = false,
  label,
  className,
}: SliderProps) {
  const currentValue = value ?? defaultValue;
  const percentage = ((currentValue - min) / (max - min)) * 100;

  return (
    <div className={cn(styles.wrapper, { [styles.disabled]: disabled }, className)}>
      {label && <label className={styles.label}>{label}</label>}
      <div className={styles.sliderContainer}>
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={currentValue}
          disabled={disabled}
          onChange={(e) => onChange?.(Number(e.target.value))}
          className={styles.slider}
          style={{
            background: `linear-gradient(to right, var(--sage-500) ${percentage}%, var(--neutral-200) ${percentage}%)`,
          }}
        />
      </div>
    </div>
  );
}
