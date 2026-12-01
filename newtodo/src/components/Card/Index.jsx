import styles from "./Card.module.css";
import { useMutation } from "@tanstack/react-query";
import { deleteItem } from "../../API/client";
import { queryClient } from "../../App";

const PRIORITY_TEXT = {
  low: "간단",
  medium: "보통",
  high: "급함",
};

const Card = ({ id, title, priority, due_date }) => {
  const { mutate: deleteMutate } = useMutation({
    mutationFn: () => {
      return deleteItem(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  return (
    <div className={styles.card}>
      <button className={styles.bntCard}>
        <p className={styles.bntTex} onClick={() => deleteMutate(id)}>
          •••
        </p>
      </button>
      <div className={styles.splitObj}>
        <h1 className={styles.title}>{title}</h1>
      </div>
      <div className={styles.state}>
        <p className={styles.stateTex}>{PRIORITY_TEXT[priority] || priority}</p>
      </div>{" "}
      <div className={styles.deadLine}>마감 ·{due_date} </div>
    </div>
  );
};

export default Card;
