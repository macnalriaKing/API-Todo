import styles from "./Popup.module.css";
import DateWithPlaceholder from "../DateWithPlaceholder/Index";
import { useReducer } from "react";
import { useMutation } from "@tanstack/react-query";
import { createItem } from "../../API/client";
import { queryClient } from "../../App";
import PopupLayout from "../PopupLayout";

const Popup = ({ closePopup }) => {
  const initial = {
    title: "",
    status: "todo",
    priority: "medium",
    due_date: "",
  };

  const reducer = (state, action) =>
    action.type === "RESET"
      ? initial
      : { ...state, [action.name]: action.value };

  const [form, dispatch] = useReducer(reducer, initial);

  const { mutate } = useMutation({
    mutationFn: createItem,
    onSuccess: () => {
      dispatch({ type: "RESET" });
      closePopup();
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const onChange = (e) =>
    dispatch({ name: e.target.name, value: e.target.value });

  const onSubmit = (e) => {
    mutate(form);
  };

  return (
    <PopupLayout closePopup={closePopup} onSubmit={onSubmit}>
      <div className={styles.popHeadTex}>
        <p className={styles.popUpMainTex}>새 할 일</p>
        <p className={styles.popUpSubTex}>해야 할 일은 하나씩 기록해 보세요.</p>
      </div>
      <form onSubmit={onSubmit}>
        <div className={styles.blankSplit}>
          <div className={styles.inputBlank}>
            <label htmlFor="name">할 일 제목</label>
            <input
              className={styles.inputWindow}
              id="name"
              name="title"
              value={form.title}
              onChange={onChange}
              placeholder="예: 프로젝트 목표 정리하기"
            />
          </div>
          <div className={styles.inputBlank}>
            <label htmlFor="status-list">상태</label>
            <select
              className={styles.inputWindow}
              id="status-list"
              name="status"
              value={form.status}
              onChange={onChange}
            >
              <option value="todo">할 일</option>
              <option value="doing">진행 중</option>
              <option value="done">완료</option>
            </select>
          </div>
          <div className={styles.inputBlank}>
            <label htmlFor="priority-list">우선순위</label>
            <select
              className={styles.inputWindow}
              id="priority-list"
              name="priority"
              value={form.priority}
              onChange={onChange}
            >
              <option value="high">급함</option>
              <option value="medium">보통</option>
              <option value="low">간단</option>
            </select>
          </div>
          <div className={styles.inputBlank}>
            <p>마감일 (선택)</p>
            <DateWithPlaceholder
              name="due_date"
              value={form.due_date}
              onChange={onChange}
            />
          </div>
        </div>
      </form>
    </PopupLayout>
  );
};

export default Popup;
