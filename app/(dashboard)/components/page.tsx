"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/atoms/Button";
import { Input } from "@/components/atoms/Input";
import { Badge } from "@/components/atoms/Badge";
import { Toggle } from "@/components/atoms/Toggle";
import { Avatar } from "@/components/atoms/Avatar";
import { Icon } from "@/components/atoms/Icon";
import { Typography } from "@/components/atoms/Typography";
import { Slider } from "@/components/atoms/Slider";
import { Checkbox } from "@/components/atoms/Checkbox";
import { Tooltip } from "@/components/atoms/Tooltip";
import { SearchBar } from "@/components/molecules/SearchBar";
import { StatCard } from "@/components/molecules/StatCard";
import { TabItem } from "@/components/molecules/TabItem";
import { MenuItem } from "@/components/molecules/MenuItem";
import { FormField } from "@/components/molecules/FormField";
import { EmptyState } from "@/components/organisms/EmptyState";
import { Accordion } from "@/components/molecules/Accordion";
import type { AccordionItemData } from "@/components/molecules/Accordion";
import { DropdownMenu } from "@/components/molecules/DropdownMenu";
import styles from "./page.module.css";

/* ─── Section Wrapper ─── */
function Section({
  id,
  title,
  description,
  children,
}: {
  id: string;
  title: string;
  description?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={styles.section}>
      <div className={styles.sectionHeader}>
        <Typography as="h2" weight="bold" size="lg">
          {title}
        </Typography>
        {description && (
          <Typography as="p" muted size="sm">
            {description}
          </Typography>
        )}
      </div>
      <div className={styles.sectionContent}>{children}</div>
    </section>
  );
}

/* ─── Sub-section ─── */
function SubSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className={styles.subSection}>
      <Typography as="h3" weight="semibold" size="sm" className={styles.subTitle}>
        {title}
      </Typography>
      <div className={styles.showcase}>{children}</div>
    </div>
  );
}

/* ─── Table of Contents ─── */
const TOC_ITEMS = [
  { id: "buttons", label: "Buttons" },
  { id: "inputs", label: "Inputs" },
  { id: "badges", label: "Badges" },
  { id: "toggles", label: "Toggles" },
  { id: "avatars", label: "Avatars" },
  { id: "icons", label: "Icons" },
  { id: "typography", label: "Typography" },
  { id: "sliders", label: "Sliders" },
  { id: "checkboxes", label: "Checkboxes" },
  { id: "tooltips", label: "Tooltips" },
  { id: "search", label: "Search Bar" },
  { id: "statcards", label: "Stat Cards" },
  { id: "tabs", label: "Tabs" },
  { id: "menuitems", label: "Menu Items" },
  { id: "formfields", label: "Form Fields" },
  { id: "emptystate", label: "Empty State" },
  { id: "accordion", label: "Accordion" },
  { id: "dropdown", label: "Dropdown" },
];

/* ─── Page ─── */
export default function ComponentsPage() {
  const [toggle1, setToggle1] = useState(false);
  const [toggle2, setToggle2] = useState(true);
  const [toggle3, setToggle3] = useState(false);
  const [slider1, setSlider1] = useState(40);
  const [slider2, setSlider2] = useState(75);
  const [check1, setCheck1] = useState(false);
  const [check2, setCheck2] = useState(true);
  const [check3, setCheck3] = useState(false);
  const [activeTab, setActiveTab] = useState("tab1");
  const [searchVal, setSearchVal] = useState("");
  const [emailNotif, setEmailNotif] = useState(true);
  const [pushNotif, setPushNotif] = useState(false);
  const [volumeVal, setVolumeVal] = useState(55);
  const [radioVal, setRadioVal] = useState("default");

  /* ─── Accordion Demo Items ─── */
  const accordionItems: AccordionItemData[] = [
    {
      id: "general",
      icon: "settings",
      title: "General Settings",
      subtitle: "Set your core application preferences.",
      children: (
        <div className={styles.accordionContent}>
          <FormField label="Application Name" required>
            <Input placeholder="My Application" />
          </FormField>
          <FormField label="Language">
            <Input placeholder="English" />
          </FormField>
        </div>
      ),
    },
    {
      id: "notifications",
      icon: "notification",
      title: "Notification Preferences",
      subtitle: "Manage your system alert types.",
      defaultOpen: true,
      children: (
        <div className={styles.accordionContent}>
          <div className={styles.radioGrid}>
            {["Default", "Focused", "Focused", "Filled", "Error"].map((label, i) => (
              <label key={i} className={styles.radioLabel}>
                <span className={cn(styles.radio, { [styles.radioActive]: (i === 0 && radioVal === "default") || (i === 3 && radioVal === "filled") })} />
                {label}
              </label>
            ))}
          </div>
          <div className={styles.volumeRow}>
            <Slider value={volumeVal} onChange={setVolumeVal} label="Volume" min={0} max={100} />
          </div>
          <div className={styles.toggleRow}>
            <Toggle checked={emailNotif} onChange={setEmailNotif} label="Email Notifications" size="sm" />
            <Toggle checked={pushNotif} onChange={setPushNotif} label="Push Notifications" size="sm" />
          </div>
        </div>
      ),
    },
    {
      id: "security",
      icon: "products",
      title: "Security Options",
      subtitle: "Configure multi-factor authentication.",
      children: (
        <div className={styles.accordionContent}>
          <Toggle checked={true} onChange={() => {}} label="Two-Factor Authentication" />
          <Toggle checked={false} onChange={() => {}} label="Biometric Login" />
        </div>
      ),
    },
  ];

  return (
    <div className={styles.page}>
      {/* ─── Page Header ─── */}
      <div className={styles.pageHeader}>
        <div>
          <Typography as="h1" weight="bold" size="xl">
            Components
          </Typography>
          <Typography as="p" muted size="sm">
            Koleksi komponen UI reusable yang tersedia di Inspire UI. Klik di sidebar untuk navigasi.
          </Typography>
        </div>
        <Badge variant="sage" size="md">v1.0</Badge>
      </div>

      {/* ─── Layout: TOC + Content ─── */}
      <div className={styles.layout}>
        {/* Content */}
        <div className={styles.content}>

          {/* ═══════════════════════════════════════════ */}
          {/* BUTTONS                                     */}
          {/* ═══════════════════════════════════════════ */}
          <Section id="buttons" title="Buttons" description="Tombol interaktif dengan berbagai variant dan ukuran.">
            <SubSection title="Variants">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outline">Outline</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="danger">Danger</Button>
            </SubSection>

            <SubSection title="Sizes">
              <Button variant="primary" size="xs">Extra Small</Button>
              <Button variant="primary" size="sm">Small</Button>
              <Button variant="primary" size="md">Medium</Button>
              <Button variant="primary" size="lg">Large</Button>
              <Button variant="primary" size="xl">Extra Large</Button>
            </SubSection>

            <SubSection title="With Icons">
              <Button variant="primary" leftIcon={<Icon name="add" size={16} />}>Add Item</Button>
              <Button variant="secondary" leftIcon={<Icon name="edit" size={16} />}>Edit</Button>
              <Button variant="outline" rightIcon={<Icon name="chevronRight" size={16} />}>Next</Button>
              <Button variant="danger" leftIcon={<Icon name="delete" size={16} />}>Delete</Button>
            </SubSection>

            <SubSection title="States">
              <Button variant="primary" isLoading>Loading...</Button>
              <Button variant="primary" disabled>Disabled</Button>
              <Button variant="primary" fullWidth>Full Width</Button>
            </SubSection>
          </Section>

          {/* ═══════════════════════════════════════════ */}
          {/* INPUTS                                      */}
          {/* ═══════════════════════════════════════════ */}
          <Section id="inputs" title="Inputs" description="Text input fields dengan label, icon, error, dan hint.">
            <SubSection title="Basic">
              <Input placeholder="Default input" />
              <Input label="With Label" placeholder="Enter your name" />
              <Input label="With Hint" placeholder="Enter email" hint="We'll never share your email." />
            </SubSection>

            <SubSection title="States">
              <Input label="Error State" placeholder="Invalid input" error="This field is required." />
              <Input label="Disabled" placeholder="Cannot edit" disabled />
            </SubSection>

            <SubSection title="With Icons">
              <Input
                placeholder="Search..."
                leftIcon={<Icon name="search" size={18} />}
              />
              <Input
                label="Email"
                placeholder="you@example.com"
                leftIcon={<Icon name="notification" size={18} />}
                rightIcon={<Icon name="check" size={18} />}
              />
            </SubSection>

            <SubSection title="Sizes">
              <Input placeholder="Small" inputSize="sm" />
              <Input placeholder="Medium (default)" inputSize="md" />
              <Input placeholder="Large" inputSize="lg" />
            </SubSection>
          </Section>

          {/* ═══════════════════════════════════════════ */}
          {/* BADGES                                      */}
          {/* ═══════════════════════════════════════════ */}
          <Section id="badges" title="Badges" description="Label status dengan berbagai warna.">
            <SubSection title="Variants">
              <Badge variant="default">Default</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="error">Error</Badge>
              <Badge variant="info">Info</Badge>
              <Badge variant="sage">Sage</Badge>
              <Badge variant="lavender">Lavender</Badge>
              <Badge variant="cream">Cream</Badge>
            </SubSection>

            <SubSection title="With Dot">
              <Badge variant="success" dot>Online</Badge>
              <Badge variant="error" dot>Offline</Badge>
              <Badge variant="warning" dot>Away</Badge>
              <Badge variant="info" dot>Busy</Badge>
            </SubSection>

            <SubSection title="Sizes">
              <Badge variant="sage" size="xs">Extra Small</Badge>
              <Badge variant="sage" size="sm">Small</Badge>
              <Badge variant="sage" size="md">Medium</Badge>
            </SubSection>
          </Section>

          {/* ═══════════════════════════════════════════ */}
          {/* TOGGLES                                     */}
          {/* ═══════════════════════════════════════════ */}
          <Section id="toggles" title="Toggle Switch" description="Switch ON/OFF dengan neumorphic design dan label status.">
            <SubSection title="Usage Example">
              <div className={styles.toggleShowcase}>
                <div className={styles.toggleCard}>
                  <div className={styles.toggleCardInfo}>
                    <Typography as="span" size="xs" weight="semibold" className={styles.toggleCategory}>SYSTEM STATUS</Typography>
                    <Typography as="p" weight="bold" size="md">System Status</Typography>
                    <Typography as="p" muted size="xs">Controls the active state of a core system function.</Typography>
                  </div>
                  <Toggle checked={toggle1} onChange={setToggle1} size="md" />
                </div>

                <div className={styles.toggleCard}>
                  <div className={styles.toggleCardInfo}>
                    <Typography as="span" size="xs" weight="semibold" className={styles.toggleCategory}>EMAIL NOTIFICATIONS</Typography>
                    <Typography as="p" weight="bold" size="md">Receive Updates</Typography>
                    <Typography as="p" muted size="xs">Controls the active state of a core system function.</Typography>
                  </div>
                  <Toggle checked={toggle2} onChange={setToggle2} size="md" />
                </div>
              </div>
            </SubSection>

            <SubSection title="States">
              <div className={styles.toggleStates}>
                <div className={styles.toggleStateRow}>
                  <Typography as="span" weight="semibold" size="xs" className={styles.toggleStateLabel}>DEFAULT (OFF)</Typography>
                  <Toggle checked={false} onChange={() => {}} size="md" />
                </div>
                <div className={styles.toggleStateRow}>
                  <Typography as="span" weight="semibold" size="xs" className={styles.toggleStateLabel}>HOVER</Typography>
                  <Toggle checked={false} onChange={() => {}} size="lg" />
                </div>
                <div className={styles.toggleStateRow}>
                  <Typography as="span" weight="semibold" size="xs" className={styles.toggleStateLabel}>ACTIVE (ON)</Typography>
                  <Toggle checked={true} onChange={() => {}} size="md" />
                </div>
                <div className={styles.toggleStateRow}>
                  <Typography as="span" weight="semibold" size="xs" className={styles.toggleStateLabel}>DISABLED</Typography>
                  <Toggle checked={false} onChange={() => {}} size="md" disabled />
                </div>
              </div>
            </SubSection>

            <SubSection title="Sizes">
              <Toggle checked={toggle3} onChange={setToggle3} label="Small" size="sm" />
              <Toggle checked={toggle2} onChange={setToggle2} label="Medium" size="md" />
              <Toggle checked={toggle1} onChange={setToggle1} label="Large" size="lg" />
            </SubSection>
          </Section>

          {/* ═══════════════════════════════════════════ */}
          {/* AVATARS                                     */}
          {/* ═══════════════════════════════════════════ */}
          <Section id="avatars" title="Avatars" description="Menampilkan user dengan foto atau inisial.">
            <SubSection title="Sizes">
              <Avatar name="XS" size="xs" />
              <Avatar name="Small User" size="sm" />
              <Avatar name="Medium User" size="md" />
              <Avatar name="Large User" size="lg" />
              <Avatar name="Extra Large" size="xl" />
            </SubSection>

            <SubSection title="With Status">
              <Avatar name="Online User" size="md" status="online" />
              <Avatar name="Offline User" size="md" status="offline" />
              <Avatar name="Busy User" size="md" status="busy" />
              <Avatar name="Away User" size="md" status="away" />
            </SubSection>

            <SubSection title="Fallback">
              <Avatar name="Ahmad Fauzi" size="lg" />
              <Avatar size="lg" />
            </SubSection>
          </Section>

          {/* ═══════════════════════════════════════════ */}
          {/* ICONS                                       */}
          {/* ═══════════════════════════════════════════ */}
          <Section id="icons" title="Icons" description="Inline SVG icon set untuk dashboard.">
            <SubSection title="Available Icons">
              <div className={styles.iconGrid}>
                {[
                  "dashboard", "analytics", "users", "products", "orders",
                  "settings", "search", "notification", "chevronRight", "chevronDown",
                  "close", "menu", "check", "add", "edit", "delete",
                  "arrowUp", "arrowDown", "components",
                ].map((name) => (
                  <div key={name} className={styles.iconItem}>
                    <Icon name={name} size={24} />
                    <span className={styles.iconName}>{name}</span>
                  </div>
                ))}
              </div>
            </SubSection>
          </Section>

          {/* ═══════════════════════════════════════════ */}
          {/* TYPOGRAPHY                                  */}
          {/* ═══════════════════════════════════════════ */}
          <Section id="typography" title="Typography" description="Sistem typography dengan weights dan sizes.">
            <SubSection title="Sizes">
              <Typography as="p" size="xs">Extra Small — 12px</Typography>
              <Typography as="p" size="sm">Small — 14px</Typography>
              <Typography as="p" size="md">Medium — 16px (default)</Typography>
              <Typography as="p" size="lg">Large — 18px</Typography>
              <Typography as="p" size="xl">Extra Large — 20px</Typography>
            </SubSection>

            <SubSection title="Weights">
              <Typography as="p" weight="light">Light (300)</Typography>
              <Typography as="p" weight="regular">Regular (400)</Typography>
              <Typography as="p" weight="medium">Medium (500)</Typography>
              <Typography as="p" weight="semibold">Semibold (600)</Typography>
              <Typography as="p" weight="bold">Bold (700)</Typography>
            </SubSection>

            <SubSection title="Heading Hierarchy">
              <Typography as="h1" weight="bold" size="xl">Heading 1</Typography>
              <Typography as="h2" weight="bold" size="lg">Heading 2</Typography>
              <Typography as="h3" weight="semibold" size="md">Heading 3</Typography>
              <Typography as="h4" weight="semibold" size="sm">Heading 4</Typography>
              <Typography as="p" muted size="sm">Muted paragraph text</Typography>
            </SubSection>
          </Section>

          {/* ═══════════════════════════════════════════ */}
          {/* SLIDERS                                     */}
          {/* ═══════════════════════════════════════════ */}
          <Section id="sliders" title="Sliders" description="Range slider untuk value selection.">
            <SubSection title="Interactive">
              <div className={styles.sliderRow}>
                <Slider value={slider1} onChange={setSlider1} label={`Volume: ${slider1}%`} />
                <Slider value={slider2} onChange={setSlider2} label={`Brightness: ${slider2}%`} min={0} max={100} />
                <Slider value={50} disabled label="Disabled" />
              </div>
            </SubSection>
          </Section>

          {/* ═══════════════════════════════════════════ */}
          {/* CHECKBOXES                                  */}
          {/* ═══════════════════════════════════════════ */}
          <Section id="checkboxes" title="Checkboxes" description="Checkbox dengan state checked, unchecked, dan indeterminate.">
            <SubSection title="States">
              <Checkbox checked={check1} onChange={setCheck1} label="Unchecked" />
              <Checkbox checked={check2} onChange={setCheck2} label="Checked" />
              <Checkbox indeterminate label="Indeterminate" />
              <Checkbox checked={check3} onChange={setCheck3} label="Disabled" disabled />
            </SubSection>
          </Section>

          {/* ═══════════════════════════════════════════ */}
          {/* TOOLTIPS                                    */}
          {/* ═══════════════════════════════════════════ */}
          <Section id="tooltips" title="Tooltips" description="Tooltip informasi yang muncul saat hover.">
            <SubSection title="Positions">
              <Tooltip content="Tooltip di atas" position="top">
                <Button variant="outline" size="sm">Top</Button>
              </Tooltip>
              <Tooltip content="Tooltip di bawah" position="bottom">
                <Button variant="outline" size="sm">Bottom</Button>
              </Tooltip>
              <Tooltip content="Tooltip di kiri" position="left">
                <Button variant="outline" size="sm">Left</Button>
              </Tooltip>
              <Tooltip content="Tooltip di kanan" position="right">
                <Button variant="outline" size="sm">Right</Button>
              </Tooltip>
            </SubSection>
          </Section>

          {/* ═══════════════════════════════════════════ */}
          {/* SEARCH BAR                                  */}
          {/* ═══════════════════════════════════════════ */}
          <Section id="search" title="Search Bar" description="Komponen pencarian dengan icon dan placeholder.">
            <SubSection title="Variants">
              <SearchBar placeholder="Search anything..." value={searchVal} onChange={setSearchVal} />
              <SearchBar placeholder="Search users..." />
            </SubSection>
          </Section>

          {/* ═══════════════════════════════════════════ */}
          {/* STAT CARDS                                  */}
          {/* ═══════════════════════════════════════════ */}
          <Section id="statcards" title="Stat Cards" description="Kartu statistik dengan variant warna dan trend indicator.">
            <SubSection title="Color Variants">
              <div className={styles.statGrid}>
                <StatCard
                  title="Total Users"
                  subtitle="Active accounts"
                  value="12,847"
                  variant="sage"
                  icon={<Icon name="users" size={22} />}
                  trend={{ value: 12.5, direction: "up" }}
                />
                <StatCard
                  title="Revenue"
                  subtitle="This month"
                  value="$48,352"
                  variant="lavender"
                  icon={<Icon name="analytics" size={22} />}
                  trend={{ value: 8.2, direction: "up" }}
                />
                <StatCard
                  title="Orders"
                  subtitle="Completed"
                  value="1,423"
                  variant="cream"
                  icon={<Icon name="orders" size={22} />}
                  trend={{ value: 3.1, direction: "down" }}
                />
                <StatCard
                  title="Products"
                  subtitle="In catalog"
                  value="384"
                  variant="default"
                  icon={<Icon name="products" size={22} />}
                />
              </div>
            </SubSection>
          </Section>

          {/* ═══════════════════════════════════════════ */}
          {/* TABS                                        */}
          {/* ═══════════════════════════════════════════ */}
          <Section id="tabs" title="Tabs" description="Tab navigation untuk switching content.">
            <SubSection title="Interactive">
              <div className={styles.tabGroup}>
                <TabItem label="Overview" isActive={activeTab === "tab1"} onClick={() => setActiveTab("tab1")} />
                <TabItem label="Analytics" isActive={activeTab === "tab2"} onClick={() => setActiveTab("tab2")} />
                <TabItem label="Reports" isActive={activeTab === "tab3"} onClick={() => setActiveTab("tab3")} count={5} />
                <TabItem label="Settings" isActive={activeTab === "tab4"} onClick={() => setActiveTab("tab4")} />
              </div>
              <div className={styles.tabContent}>
                <Typography as="p" size="sm" muted>
                  Active tab: <strong>{activeTab}</strong>
                </Typography>
              </div>
            </SubSection>

            <SubSection title="With Icons">
              <div className={styles.tabGroup}>
                <TabItem label="Dashboard" icon={<Icon name="dashboard" size={16} />} isActive />
                <TabItem label="Users" icon={<Icon name="users" size={16} />} count={12} />
                <TabItem label="Settings" icon={<Icon name="settings" size={16} />} />
              </div>
            </SubSection>
          </Section>

          {/* ═══════════════════════════════════════════ */}
          {/* MENU ITEMS                                  */}
          {/* ═══════════════════════════════════════════ */}
          <Section id="menuitems" title="Menu Items" description="Item navigasi untuk sidebar atau dropdown.">
            <SubSection title="Variants">
              <div className={styles.menuList}>
                <MenuItem label="Dashboard" icon={<Icon name="dashboard" size={18} />} isActive />
                <MenuItem label="Notifications" icon={<Icon name="notification" size={18} />} badge={<Badge variant="error" size="xs">3</Badge>} />
                <MenuItem label="Settings" icon={<Icon name="settings" size={18} />} />
                <MenuItem label="Delete Account" icon={<Icon name="delete" size={18} />} />
              </div>
            </SubSection>
          </Section>

          {/* ═══════════════════════════════════════════ */}
          {/* FORM FIELDS                                 */}
          {/* ═══════════════════════════════════════════ */}
          <Section id="formfields" title="Form Fields" description="Wrapper untuk label, input, error, dan hint.">
            <SubSection title="Examples">
              <div className={styles.formGrid}>
                <FormField label="Full Name" required>
                  <Input placeholder="Enter your full name" />
                </FormField>
                <FormField label="Email Address" required hint="We'll never share your email.">
                  <Input placeholder="you@example.com" type="email" />
                </FormField>
                <FormField label="Password" error="Password must be at least 8 characters.">
                  <Input placeholder="Enter password" type="password" error="Password must be at least 8 characters." />
                </FormField>
              </div>
            </SubSection>
          </Section>

          {/* ═══════════════════════════════════════════ */}
          {/* EMPTY STATE                                 */}
          {/* ═══════════════════════════════════════════ */}
          <Section id="emptystate" title="Empty State" description="Placeholder ketika data kosong.">
            <SubSection title="Default">
              <EmptyState
                illustration={<span style={{ fontSize: "4rem" }}>📭</span>}
                title="No Data Found"
                description="Belum ada data yang tersedia. Mulai tambahkan data baru."
                action={{ label: "Add New Item", onClick: () => alert("Add clicked!") }}
              />
            </SubSection>
          </Section>

          {/* ═══════════════════════════════════════════ */}
          {/* ACCORDION                                   */}
          {/* ═══════════════════════════════════════════ */}
          <Section id="accordion" title="Accordion" description="Collapsible panel dengan sage green header, icon, dan animasi expand/collapse.">
            <SubSection title="Interactive Demo">
              <div className={styles.accordionDemo}>
                <Accordion items={accordionItems} />
              </div>
            </SubSection>

            <SubSection title="Multiple Open">
              <div className={styles.accordionDemo}>
                <Accordion
                  multiple
                  items={[
                    {
                      id: "faq1",
                      icon: "dashboard",
                      title: "What is Inspire UI?",
                      subtitle: "Learn about this project.",
                      defaultOpen: true,
                      children: (
                        <Typography as="p" size="sm">Inspire UI adalah admin dashboard template modern dengan desain soft neumorphic, dibangun menggunakan Next.js dan Atomic Design methodology.</Typography>
                      ),
                    },
                    {
                      id: "faq2",
                      icon: "components",
                      title: "How to use components?",
                      subtitle: "Import and usage guide.",
                      defaultOpen: true,
                      children: (
                        <Typography as="p" size="sm">Import komponen dari path <code>@/components/molecules/Accordion</code> dan gunakan prop items untuk mendefinisikan accordion sections.</Typography>
                      ),
                    },
                    {
                      id: "faq3",
                      icon: "analytics",
                      title: "Is it responsive?",
                      children: (
                        <Typography as="p" size="sm">Ya! Semua komponen Inspire UI didesain responsive dan bekerja dengan baik di desktop, tablet, dan mobile.</Typography>
                      ),
                    },
                  ]}
                />
              </div>
            </SubSection>
          </Section>

          {/* ═══════════════════════════════════════════ */}
          {/* DROPDOWN MENU                               */}
          {/* ═══════════════════════════════════════════ */}
          <Section id="dropdown" title="Dropdown Menu" description="Menu dropdown dengan search, grouped items, icons, badges, dan selected state.">
            <SubSection title="Interactive Demo">
              <div className={styles.dropdownDemo}>
                <DropdownMenu
                  placeholder="Select an Option"
                  groups={[
                    {
                      label: "General Options",
                      items: [
                        { id: "profile", label: "Profile", icon: "users" },
                        { id: "settings", label: "Settings", icon: "settings" },
                        { id: "notif", label: "Notifications", icon: "notification", badge: "2" },
                        { id: "security", label: "Security", icon: "products" },
                      ],
                    },
                    {
                      label: "Project Selection",
                      items: [
                        { id: "alpha", label: "Project Alpha" },
                        { id: "beta", label: "Project Beta" },
                        { id: "gamma", label: "Project Gamma", selected: true },
                        { id: "delta", label: "Project Delta" },
                      ],
                    },
                    {
                      label: "System Actions",
                      items: [
                        { id: "import", label: "Import Data", icon: "arrowDown" },
                        { id: "export", label: "Export Report", icon: "arrowUp" },
                        { id: "signout", label: "Sign Out", icon: "close", variant: "danger" as const },
                      ],
                    },
                  ]}
                />
              </div>
            </SubSection>

            <SubSection title="Variants">
              <div className={styles.dropdownVariants}>
                <DropdownMenu
                  placeholder="Default"
                  variant="default"
                  searchable={false}
                  groups={[{ label: "Actions", items: [
                    { id: "v1-edit", label: "Edit", icon: "edit" },
                    { id: "v1-dup", label: "Duplicate", icon: "add" },
                    { id: "v1-del", label: "Delete", icon: "delete", variant: "danger" as const },
                  ]}]}
                />
                <DropdownMenu
                  placeholder="Primary"
                  variant="primary"
                  searchable={false}
                  groups={[{ label: "Actions", items: [
                    { id: "v2-edit", label: "Edit", icon: "edit" },
                    { id: "v2-dup", label: "Duplicate", icon: "add" },
                    { id: "v2-del", label: "Delete", icon: "delete", variant: "danger" as const },
                  ]}]}
                />
                <DropdownMenu
                  placeholder="Outline"
                  variant="outline"
                  searchable={false}
                  groups={[{ label: "Actions", items: [
                    { id: "v3-edit", label: "Edit", icon: "edit" },
                    { id: "v3-dup", label: "Duplicate", icon: "add" },
                    { id: "v3-del", label: "Delete", icon: "delete", variant: "danger" as const },
                  ]}]}
                />
                <DropdownMenu
                  placeholder="Ghost"
                  variant="ghost"
                  searchable={false}
                  groups={[{ label: "Actions", items: [
                    { id: "v4-edit", label: "Edit", icon: "edit" },
                    { id: "v4-dup", label: "Duplicate", icon: "add" },
                    { id: "v4-del", label: "Delete", icon: "delete", variant: "danger" as const },
                  ]}]}
                />
              </div>
            </SubSection>

            <SubSection title="Sizes">
              <div className={styles.dropdownVariants}>
                <DropdownMenu
                  placeholder="Small"
                  variant="default"
                  size="sm"
                  searchable={false}
                  groups={[{ label: "Options", items: [
                    { id: "s1-a", label: "Option A" },
                    { id: "s1-b", label: "Option B" },
                    { id: "s1-c", label: "Option C" },
                  ]}]}
                />
                <DropdownMenu
                  placeholder="Medium (Default)"
                  variant="default"
                  size="md"
                  searchable={false}
                  groups={[{ label: "Options", items: [
                    { id: "s2-a", label: "Option A" },
                    { id: "s2-b", label: "Option B" },
                    { id: "s2-c", label: "Option C" },
                  ]}]}
                />
                <DropdownMenu
                  placeholder="Large"
                  variant="default"
                  size="lg"
                  searchable={false}
                  groups={[{ label: "Options", items: [
                    { id: "s3-a", label: "Option A" },
                    { id: "s3-b", label: "Option B" },
                    { id: "s3-c", label: "Option C" },
                  ]}]}
                />
              </div>
            </SubSection>

          </Section>

        </div>
      </div>
    </div>
  );
}
