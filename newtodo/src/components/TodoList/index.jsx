import DoneCardList from "../DoneCardList";
import DoingCardList from "../DoingCardList";
import TodoCardList from "../TodoCardList";
import styles from "./index.module.css";

const TodoList = ({ todoData, doingData, doneData }) => {
  return (
    <>
      <div className={styles.mainContent}>
        <TodoCardList todoData={todoData} />
        <DoingCardList doingData={doingData} />
        <DoneCardList doneData={doneData} />
      </div>
    </>
  );
};

export default TodoList;
