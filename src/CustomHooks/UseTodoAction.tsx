export const useTodoActions = (dispatch: React.Dispatch<any>) => {
  const addTodo = (text: string) => {
    if (!text.trim()) return;

    dispatch({
      type: "ADD_TODO",
      payload: text.trim()
    });
  };

  const deleteTodo = (id: number) => {
    dispatch({
      type: "DELETE_TODO",
      payload: id
    });
  };

  const editTodo = (id: number, text: string) => {
    if (!text.trim()) return;

    dispatch({
      type: "EDIT_TASK",
      payload: id,
      text: text.trim()
    });
  };

  const toggleTodo = (id: number) => {
    dispatch({
      type: "TOGGLE_TODO",
      payload: id
    });
  };

  return {
    addTodo,
    deleteTodo,
    editTodo,
    toggleTodo
  };
};

