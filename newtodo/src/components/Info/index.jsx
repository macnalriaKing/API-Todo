import styles from "./index.module.css";

const Info = ({ todoCount, doingCount, doneCount }) => {
  return (
    <div className={styles.info}>
      <div className={styles.infoScreen}>
        <h1>전체 할 일</h1>
        <h2>{todoCount}</h2>
      </div>
      <div className={styles.infoScreen}>
        <h1>진행 중</h1>
        <h2>{doingCount}</h2>
      </div>
      <div className={styles.infoScreen}>
        <h1>완료</h1>
        <h2>{doneCount}</h2>
      </div>
    </div>
  );
};

export default Info;
