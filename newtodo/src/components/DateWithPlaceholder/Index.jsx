import styles from "./DateWithPlaceholder.module.css";

export default function DateWithPlaceholder({ value, onChange }) {
  return (
    <input
      className={styles.inputWindow}
      type="text"
      name="due_date"
      value={value}
      onChange={onChange}
      placeholder="마감일을 선택하세요"
      onFocus={(e) => {
        e.currentTarget.type = "date";
      }}
      onBlur={(e) => {
        if (!e.currentTarget.value) {
          e.currentTarget.type = "text";
        }
      }}
    />
  );
}
