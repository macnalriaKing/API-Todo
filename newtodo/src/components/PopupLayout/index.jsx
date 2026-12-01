import styles from "./index.module.css";

const PopupLayout = ({ children, closePopup, onSubmit }) => {
  return (
    <div className={styles.container}>
      <div className={styles.popup}>
        <button className={styles.closeBnt} onClick={closePopup}>
          ×
        </button>
        {children}
        <div className={styles.bntSplit}>
          <button className={styles.footBnt} onClick={closePopup}>
            취소
          </button>
          <button className={styles.footBntSecond} onClick={() => onSubmit()}>
            할 일 추가
          </button>
        </div>
      </div>
    </div>
  );
};

export default PopupLayout;
