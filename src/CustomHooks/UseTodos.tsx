import { getTaskInitialState, Taskreducer } from "@/Reducer";
import { useReducer } from "react";



export const useTodos = () => {
  const [state, dispatch] = useReducer(
    Taskreducer,
    undefined,
    getTaskInitialState
  );

  return {
    ...state,   // todos, completed, pending, length
    dispatch
  };
};

export { Taskreducer, getTaskInitialState };
