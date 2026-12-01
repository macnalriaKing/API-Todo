import styles from "./index.module.css";
import Card from "../Card/Index";

const DoneCardList = ({ doneData }) => {
  return (
    <div className={styles.mainCard}>
      <p className={styles.space}>종료된 일</p>
      <div className={styles.cardSpirit}>
        {doneData?.map((todo) => (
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

export default DoneCardList;
