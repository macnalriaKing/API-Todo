import styles from "./index.module.css";
import Card from "../Card/Index";

const DoingCardList = ({ doingData }) => {
  return (
    <div className={styles.mainCard}>
      <p className={styles.space}>진행중</p>
      <div className={styles.cardSpirit}>
        {doingData?.map((todo) => (
          <Card
            key={todo.id}
            id={todo.id}
            title={todo.title}
            priority={todo.priority}
            due_date={todo.due_date}
            status={todo.status}
          />
        ))}
      </div>
    </div>
  );
};

export default DoingCardList;
