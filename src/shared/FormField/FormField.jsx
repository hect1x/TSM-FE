import styles from "./FormField.module.css";

export default function FormField({
  label,
  id,
  type = "text",
  value,
  onChange,
  placeholder,
  required = false,
  error,
  min,
  step,
}) {
  return (
    <div className={styles.container}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}
          {required && <span className={styles.required}> *</span>}
        </label>
      )}
      <input
        id={id}
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        min={min}
        step={step}
        className={`${styles.input} ${error ? styles.hasError : ""}`}
      />
      {error && <span className={styles.error}>{error}</span>}
    </div>
  );
}
