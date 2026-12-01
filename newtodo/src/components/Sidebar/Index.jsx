import styles from "./Sidebar.module.css";
import { useState } from "react";

const Sidebar = () => {
  const [isActive, setIsActive] = useState(false);
  return (
    <div className={styles.sidebar}>
      <header className={styles.header}>
        <div className={styles.mainLogo}>
          <h1 className={styles.logo}>◒</h1>
          <h1 className={styles.mainName}>모아</h1>
        </div>
        <div className={styles.mainPlan}>
          <p className={styles.subText}>MY WORKSPACE</p>
          <button
            type="button"
            onClick={() => setIsActive((prev) => !prev)}
            className={`${styles.todoTool} ${isActive ? styles.active : ""}`}
          >
            <h2>▦ &nbsp;내 보드</h2>
          </button>
          <button className={styles.todoTool}>
            <h2>◷ 오늘 할 일</h2>
          </button>
          <button className={styles.todoTool}>
            <h2>✓ 완료한 일</h2>
          </button>
        </div>
      </header>
      <footer className={styles.footText}>
        <p>작은 일을 모아,</p>
        <p>나의 하루를 만들어요.</p>
      </footer>
    </div>
  );
};

export default Sidebar;
