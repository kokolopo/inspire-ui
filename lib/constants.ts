/**
 * Application-wide constants
 */

export const APP_NAME = "Inspire UI";
export const APP_DESCRIPTION = "Modern Admin Dashboard Template";

/**
 * Navigation sub-items for the Components menu
 */
export const COMPONENT_SUB_ITEMS = [
  { label: "Buttons", href: "/components#buttons" },
  { label: "Inputs", href: "/components#inputs" },
  { label: "Badges", href: "/components#badges" },
  { label: "Toggles", href: "/components#toggles" },
  { label: "Avatars", href: "/components#avatars" },
  { label: "Icons", href: "/components#icons" },
  { label: "Typography", href: "/components#typography" },
  { label: "Sliders", href: "/components#sliders" },
  { label: "Checkboxes", href: "/components#checkboxes" },
  { label: "Tooltips", href: "/components#tooltips" },
  { label: "Search Bar", href: "/components#search" },
  { label: "Stat Cards", href: "/components#statcards" },
  { label: "Tabs", href: "/components#tabs" },
  { label: "Menu Items", href: "/components#menuitems" },
  { label: "Form Fields", href: "/components#formfields" },
  { label: "Empty State", href: "/components#emptystate" },
  { label: "Accordion", href: "/components#accordion" },
  { label: "Dropdown", href: "/components#dropdown" },
] as const;

/**
 * Navigation items for the sidebar
 */
export const NAV_ITEMS = [
  {
    label: "Dashboard",
    href: "/dashboard",
    icon: "dashboard",
  },
  {
    label: "Analytics",
    href: "/analytics",
    icon: "analytics",
  },
  {
    label: "Users",
    href: "/users",
    icon: "users",
  },
  {
    label: "Products",
    href: "/products",
    icon: "products",
  },
  {
    label: "Orders",
    href: "/orders",
    icon: "orders",
  },
  {
    label: "Components",
    href: "/components",
    icon: "components",
    children: COMPONENT_SUB_ITEMS,
  },
  {
    label: "Settings",
    href: "/settings",
    icon: "settings",
  },
] as const;

/**
 * Breakpoints (matches Tailwind defaults)
 */
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  "2xl": 1536,
} as const;

/**
 * Pagination defaults
 */
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_PER_PAGE: 10,
  PER_PAGE_OPTIONS: [10, 25, 50, 100],
} as const;
