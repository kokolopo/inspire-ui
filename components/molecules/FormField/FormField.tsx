import type { FormFieldProps } from "@/types/components";
import { cn } from "@/lib/utils";
import styles from "./FormField.module.css";

export function FormField({ label, error, hint, required, children, className }: FormFieldProps) {
  return (
    <div className={cn(styles.field, className)}>
      <label className={styles.label}>
        {label}
        {required && <span className={styles.required}>*</span>}
      </label>
      {children}
      {error && <p className={styles.error}>{error}</p>}
      {hint && !error && <p className={styles.hint}>{hint}</p>}
    </div>
  );
}
