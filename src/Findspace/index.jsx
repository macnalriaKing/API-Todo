import styles from "./index.module.css";
import Icon from "../assets/Rectangle.svg";
const FindSpace = () => {
  return (
    <>
      <div className={styles.menu}>
        <h1>모임칸</h1>
        <button className={styles.Reservation}>
          <p>내 예약</p>
        </button>
      </div>
      <div className={styles.totalPage}>
        <p className={styles.mainText}>공간 찾기</p>
        <p className={styles.subText}>함께 공부할 공간을 골라보세요.</p>
        <div className={styles.bntInfo}>
          <div className={styles.roomBnt}>
            <div className={styles.roomCheck}>
              <img src={Icon} className={styles.Icon} />
              <div className={styles.lineSplit}>
                <p className={styles.roomName}>포커스룸</p>
                <p>2층 · 최대 2인</p>
              </div>
              <button className={styles.inBnt}>선택</button>
            </div>
            <div className={styles.roomCheck}>
              <img src={Icon} className={styles.Icon} />
              <div className={styles.lineSplit}>
                <p className={styles.roomName}>라운드룸</p>
                <p>2층 · 최대 4인</p>
              </div>
              <button className={styles.inBnt}>선택</button>
            </div>
            <div className={styles.roomCheck}>
              <img src={Icon} className={styles.Icon} />
              <div className={styles.lineSplit}>
                <p className={styles.roomName}>세미나룸</p>
                <p>3층 · 최대 8인</p>
              </div>
              <button className={styles.inBnt}>선택</button>
            </div>
          </div>
          <div className={styles.information}>
            <p className={styles.info}>이용 안내</p>
            <div className={styles.infoSplit}>
              <p className={styles.infoTime}>매일 09:00–18:00</p>
              <p className={styles.infoTime}>한 번에 한 시간씩 예약해요.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default FindSpace;
