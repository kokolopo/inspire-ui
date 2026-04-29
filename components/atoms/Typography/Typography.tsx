import type { TypographyProps } from "@/types/components";
import { cn } from "@/lib/utils";
import styles from "./Typography.module.css";

export function Typography({
  as: Component = "p",
  weight = "regular",
  size = "md",
  muted = false,
  children,
  className,
}: TypographyProps) {
  return (
    <Component
      className={cn(
        styles.typography,
        styles[`weight-${weight}`],
        styles[`size-${size}`],
        { [styles.muted]: muted },
        className
      )}
    >
      {children}
    </Component>
  );
}
