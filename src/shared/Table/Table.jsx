import styles from "./Table.module.css";

function StatusBadge({ status }) {
  const variantClass = styles[status.toLowerCase()] ?? "";
  return (
    <span className={`${styles.badge} ${variantClass}`}>{status}</span>
  );
}

export default function Table({ columns, rows, emptyMessage = "No data." }) {
  return (
    <div className={styles.wrapper}>
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} className={styles.th}>
                {col.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className={`${styles.td} ${styles.empty}`}>
                {emptyMessage}
              </td>
            </tr>
          ) : (
            rows.map((row, i) => (
              <tr key={i}>
                {columns.map((col) => (
                  <td key={col.key} className={styles.td}>
                    {col.key === "Status" ? (
                      <StatusBadge status={row[col.key]} />
                    ) : (
                      row[col.key]
                    )}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
