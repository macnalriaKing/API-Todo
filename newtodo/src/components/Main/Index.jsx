import Card from "../Card/Index";
import styles from "./Main.module.css";
import { useQuery } from "@tanstack/react-query";
import { getItems } from "../../API/client";
import Header from "../Header";
import Info from "../Info";
import Popup from "../Popup/Index";
import { useState } from "react";
import TodoList from "../TodoList";

const Main = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { data } = useQuery({
    queryKey: ["todos"],
    queryFn: getItems,
  });

  const openPopup = () => {
    setIsOpen(true);
  };

  const closePopup = () => {
    setIsOpen(false);
  };

  const todoData = data?.filter((card) => card.status === "todo");
  const doingData = data?.filter((card) => card.status === "doing");
  const doneData = data?.filter((card) => card.status === "done");
  const todoCount = data?.filter((card) => card.status === "todo").length;
  const doingCount = data?.filter((card) => card.status === "doing").length;
  const doneCount = data?.filter((card) => card.status === "done").length;

  return (
    <div className={styles.main}>
      <Header openPopup={openPopup} />
      <Info
        todoCount={todoCount}
        doingCount={doingCount}
        doneCount={doneCount}
      />
      <TodoList todoData={todoData} doingData={doingData} doneData={doneData} />

      {isOpen && <Popup closePopup={closePopup} />}
    </div>
  );
};

export default Main;
