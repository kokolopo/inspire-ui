import type { ReactNode, ButtonHTMLAttributes, InputHTMLAttributes } from "react";

/* ─── Size & Variant Types ─── */

export type Size = "xs" | "sm" | "md" | "lg" | "xl";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "ghost"
  | "danger";

export type BadgeVariant =
  | "default"
  | "success"
  | "warning"
  | "error"
  | "info"
  | "sage"
  | "lavender"
  | "cream";

export type InputState = "default" | "focused" | "error" | "filled";

/* ─── Component Props ─── */

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: Size;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
}

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  inputSize?: Size;
}

export interface BadgeProps {
  variant?: BadgeVariant;
  size?: Size;
  children: ReactNode;
  dot?: boolean;
  className?: string;
}

export interface ToggleProps {
  checked?: boolean;
  onChange?: (checked: boolean) => void;
  size?: Size;
  disabled?: boolean;
  label?: string;
  className?: string;
}

export interface AvatarProps {
  src?: string;
  alt?: string;
  name?: string;
  size?: Size;
  status?: "online" | "offline" | "busy" | "away";
  className?: string;
}

export interface TooltipProps {
  content: string;
  children: ReactNode;
  position?: "top" | "bottom" | "left" | "right";
  delay?: number;
  className?: string;
}

export interface TypographyProps {
  as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6" | "p" | "span" | "label";
  weight?: "light" | "regular" | "medium" | "semibold" | "bold";
  size?: Size;
  muted?: boolean;
  children: ReactNode;
  className?: string;
}

export interface SliderProps {
  min?: number;
  max?: number;
  step?: number;
  value?: number;
  defaultValue?: number;
  onChange?: (value: number) => void;
  disabled?: boolean;
  label?: string;
  className?: string;
}

export interface CheckboxProps {
  checked?: boolean;
  indeterminate?: boolean;
  onChange?: (checked: boolean) => void;
  disabled?: boolean;
  label?: string;
  className?: string;
}

/* ─── Molecule Props ─── */

export interface StatCardProps {
  title: string;
  subtitle?: string;
  value?: string | number;
  icon?: ReactNode;
  trend?: {
    value: number;
    direction: "up" | "down";
  };
  variant?: "sage" | "lavender" | "cream" | "default";
  className?: string;
}

export interface NavItemProps {
  label: string;
  href: string;
  icon?: ReactNode;
  isActive?: boolean;
  badge?: string | number;
  onClick?: () => void;
  className?: string;
}

export interface SearchBarProps {
  placeholder?: string;
  value?: string;
  onChange?: (value: string) => void;
  onSearch?: (value: string) => void;
  className?: string;
}

export interface MenuItemProps {
  label: string;
  icon?: ReactNode;
  badge?: ReactNode;
  onClick?: () => void;
  href?: string;
  isActive?: boolean;
  className?: string;
}

export interface FormFieldProps {
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
  className?: string;
}

export interface TabItemProps {
  label: string;
  icon?: ReactNode;
  isActive?: boolean;
  onClick?: () => void;
  count?: number;
  className?: string;
}

export interface NotificationItemProps {
  title: string;
  message: string;
  timestamp: string;
  read?: boolean;
  avatar?: string;
  onClick?: () => void;
  className?: string;
}

export interface UserInfoProps {
  name: string;
  email?: string;
  avatar?: string;
  role?: string;
  className?: string;
}
