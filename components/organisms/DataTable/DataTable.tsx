import { cn } from "@/lib/utils";
import styles from "./DataTable.module.css";

interface DataTableProps<T> {
  columns: { key: string; label: string; width?: string }[];
  data: T[];
  renderRow?: (item: T, index: number) => React.ReactNode;
  className?: string;
}

export function DataTable<T extends Record<string, unknown>>({ columns, data, renderRow, className }: DataTableProps<T>) {
  return (
    <div className={cn(styles.wrapper, className)}>
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} className={styles.th} style={{ width: col.width }}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) =>
            renderRow ? (
              renderRow(item, index)
            ) : (
              <tr key={index} className={styles.tr}>
                {columns.map((col) => (
                  <td key={col.key} className={styles.td}>
                    {String(item[col.key] ?? "")}
                  </td>
                ))}
              </tr>
            )
          )}
        </tbody>
      </table>
    </div>
  );
}
