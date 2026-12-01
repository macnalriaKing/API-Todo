import styles from "./index.module.css";

const Header = ({ openPopup }) => {
  return (
    <header className={styles.bntTex}>
      <div className={styles.headerMainTex}>
        <p className={styles.headerTopTex}>MY TASK BOARD</p>
        <div className={styles.splitTex}>
          <p className={styles.headerBodyTex}>오늘의 보드</p>
          <p className={styles.headerFootTex}>
            할 일을 한눈에 정리하고, 하나씩 끝내 보세요.
          </p>
        </div>
      </div>
      <div>
        <button className={styles.bntPopUp} onClick={openPopup}>
          <p className={styles.popTex}>+ 새 할 일</p>
        </button>
      </div>
    </header>
  );
};

export default Header;
