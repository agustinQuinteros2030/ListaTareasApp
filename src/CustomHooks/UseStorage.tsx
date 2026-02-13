import type { Todo } from "@/Interfaces/todo.interface";
import { useEffect, useRef } from "react";

export const useTodosStorage = (
  todos: Todo[],
  dispatch: React.Dispatch<any>
) => {
  const isFirstRender = useRef(true);

  useEffect(() => {
    const stored = localStorage.getItem("todos");
    if (stored) {
      dispatch({ type: "SET_ALL", payload: JSON.parse(stored) });
    }
  }, [dispatch]);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);
};
