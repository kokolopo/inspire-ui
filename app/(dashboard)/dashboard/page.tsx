"use client";

import { Icon } from "@/components/atoms/Icon";
import { Badge } from "@/components/atoms/Badge";
import { Avatar } from "@/components/atoms/Avatar";
import { Button } from "@/components/atoms/Button";
import { Toggle } from "@/components/atoms/Toggle";
import { Typography } from "@/components/atoms/Typography";
import { StatCard } from "@/components/molecules/StatCard";
import { TabItem } from "@/components/molecules/TabItem";
import { ChartCard } from "@/components/organisms/ChartCard";
import { DataTable } from "@/components/organisms/DataTable";
import { useState } from "react";
import styles from "./page.module.css";

/* ─── Mock Data ─── */

const statsData = [
  {
    title: "Total Users",
    subtitle: "Active accounts",
    value: "12,847",
    variant: "sage" as const,
    icon: <Icon name="users" size={22} />,
    trend: { value: 12.5, direction: "up" as const },
  },
  {
    title: "Revenue",
    subtitle: "This month",
    value: "$48,352",
    variant: "lavender" as const,
    icon: <Icon name="analytics" size={22} />,
    trend: { value: 8.2, direction: "up" as const },
  },
  {
    title: "Orders",
    subtitle: "Completed",
    value: "1,423",
    variant: "sage" as const,
    icon: <Icon name="orders" size={22} />,
    trend: { value: 3.1, direction: "down" as const },
  },
  {
    title: "Products",
    subtitle: "In catalog",
    value: "384",
    variant: "cream" as const,
    icon: <Icon name="products" size={22} />,
    trend: { value: 5.7, direction: "up" as const },
  },
];

const recentOrders = [
  { id: "ORD-001", customer: "Ahmad Fauzi", items: 3, total: "$245.00", status: "Completed", date: "28 Apr 2026" },
  { id: "ORD-002", customer: "Siti Rahma", items: 1, total: "$89.00", status: "Processing", date: "28 Apr 2026" },
  { id: "ORD-003", customer: "Budi Santoso", items: 5, total: "$512.00", status: "Pending", date: "27 Apr 2026" },
  { id: "ORD-004", customer: "Dewi Lestari", items: 2, total: "$178.00", status: "Completed", date: "27 Apr 2026" },
  { id: "ORD-005", customer: "Eko Prasetyo", items: 4, total: "$367.00", status: "Cancelled", date: "26 Apr 2026" },
];

const recentActivities = [
  { name: "Ahmad Fauzi", action: "placed a new order", time: "2 min ago", avatar: undefined },
  { name: "Siti Rahma", action: "updated profile", time: "15 min ago", avatar: undefined },
  { name: "System", action: "backup completed", time: "1 hour ago", avatar: undefined },
  { name: "Budi Santoso", action: "submitted a review", time: "3 hours ago", avatar: undefined },
  { name: "Dewi Lestari", action: "registered account", time: "5 hours ago", avatar: undefined },
];

const chartData = [
  { month: "Jan", value: 65 },
  { month: "Feb", value: 78 },
  { month: "Mar", value: 52 },
  { month: "Apr", value: 91 },
  { month: "May", value: 84 },
  { month: "Jun", value: 72 },
  { month: "Jul", value: 96 },
];

const orderColumns = [
  { key: "id", label: "Order ID", width: "120px" },
  { key: "customer", label: "Customer" },
  { key: "items", label: "Items", width: "80px" },
  { key: "total", label: "Total", width: "100px" },
  { key: "status", label: "Status", width: "120px" },
  { key: "date", label: "Date", width: "130px" },
];

/* ─── Status Badge Variant Map ─── */
function getStatusVariant(status: string) {
  switch (status) {
    case "Completed": return "success" as const;
    case "Processing": return "info" as const;
    case "Pending": return "warning" as const;
    case "Cancelled": return "error" as const;
    default: return "default" as const;
  }
}

/* ─── Page Component ─── */

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [notifEnabled, setNotifEnabled] = useState(true);

  const maxChartValue = Math.max(...chartData.map((d) => d.value));

  return (
    <div className={styles.page}>
      {/* ─── Welcome Section ─── */}
      <section className={styles.welcome}>
        <div>
          <Typography as="h2" weight="bold" size="xl">
            Selamat Datang, Admin 👋
          </Typography>
          <Typography as="p" muted size="sm">
            Berikut ringkasan aktivitas dashboard hari ini.
          </Typography>
        </div>
        <div className={styles.welcomeActions}>
          <Toggle
            checked={notifEnabled}
            onChange={setNotifEnabled}
            label="Notifications"
            size="sm"
          />
          <Button variant="primary" size="sm" leftIcon={<Icon name="add" size={16} />}>
            New Order
          </Button>
        </div>
      </section>

      {/* ─── Stat Cards ─── */}
      <section className={styles.statsGrid}>
        {statsData.map((stat, i) => (
          <StatCard key={i} {...stat} />
        ))}
      </section>

      {/* ─── Charts + Activity ─── */}
      <section className={styles.chartsRow}>
        {/* Revenue Chart */}
        <ChartCard
          title="Revenue Overview"
          subtitle="Monthly revenue trend"
          action={
            <div className={styles.tabGroup}>
              <TabItem label="Weekly" isActive={activeTab === "weekly"} onClick={() => setActiveTab("weekly")} />
              <TabItem label="Monthly" isActive={activeTab === "overview"} onClick={() => setActiveTab("overview")} />
            </div>
          }
        >
          <div className={styles.chart}>
            {chartData.map((d) => (
              <div key={d.month} className={styles.chartBar}>
                <div
                  className={styles.bar}
                  style={{ height: `${(d.value / maxChartValue) * 100}%` }}
                >
                  <span className={styles.barTooltip}>${d.value}k</span>
                </div>
                <span className={styles.barLabel}>{d.month}</span>
              </div>
            ))}
          </div>
        </ChartCard>

        {/* Recent Activity */}
        <div className={styles.activityCard}>
          <div className={styles.activityHeader}>
            <Typography as="h3" weight="semibold" size="sm">
              Recent Activity
            </Typography>
            <Button variant="ghost" size="xs">View All</Button>
          </div>
          <div className={styles.activityList}>
            {recentActivities.map((activity, i) => (
              <div key={i} className={styles.activityItem}>
                <Avatar name={activity.name} size="sm" />
                <div className={styles.activityContent}>
                  <p className={styles.activityText}>
                    <strong>{activity.name}</strong> {activity.action}
                  </p>
                  <span className={styles.activityTime}>{activity.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Recent Orders Table ─── */}
      <section className={styles.tableSection}>
        <div className={styles.tableHeader}>
          <Typography as="h3" weight="semibold" size="sm">
            Recent Orders
          </Typography>
          <Button variant="outline" size="sm" rightIcon={<Icon name="chevronRight" size={16} />}>
            View All Orders
          </Button>
        </div>
        <DataTable
          columns={orderColumns}
          data={recentOrders}
          renderRow={(item, index) => (
            <tr key={index} className={styles.tableRow}>
              <td className={styles.td}>
                <Typography as="span" weight="medium" size="sm">{item.id}</Typography>
              </td>
              <td className={styles.td}>
                <div className={styles.customerCell}>
                  <Avatar name={item.customer} size="xs" />
                  <span>{item.customer}</span>
                </div>
              </td>
              <td className={styles.td}>{item.items}</td>
              <td className={styles.td}>
                <Typography as="span" weight="semibold" size="sm">{item.total}</Typography>
              </td>
              <td className={styles.td}>
                <Badge variant={getStatusVariant(item.status)} size="sm">
                  {item.status}
                </Badge>
              </td>
              <td className={styles.td}>
                <Typography as="span" muted size="xs">{item.date}</Typography>
              </td>
            </tr>
          )}
        />
      </section>

      {/* ─── Quick Actions ─── */}
      <section className={styles.quickActions}>
        <Button variant="primary" leftIcon={<Icon name="add" size={18} />}>
          Add Product
        </Button>
        <Button variant="secondary" leftIcon={<Icon name="users" size={18} />}>
          Manage Users
        </Button>
        <Button variant="outline" leftIcon={<Icon name="analytics" size={18} />}>
          Export Report
        </Button>
        <Button variant="ghost" leftIcon={<Icon name="settings" size={18} />}>
          Settings
        </Button>
      </section>
    </div>
  );
}
