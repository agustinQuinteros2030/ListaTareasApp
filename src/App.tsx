import { useReducer, useState } from "react";
import { getTaskInitialState, Taskreducer } from "./Reducer";
import { useTodosStorage } from "./CustomHooks/UseStorage";
import { useTodoActions } from "./CustomHooks/UseTodoAction";
import { useConfirm } from "./CustomHooks/UseConfirm";
import { TodoHeader } from "./ComponentsCustom/Header";
import { TodoInput } from "./ComponentsCustom/TodoImput";
import { TodoProgress } from "./ComponentsCustom/BarProgress";
import { TodoList } from "./ComponentsCustom/TodoList";
import { ConfirmModal } from "./Modal/ConfirmModal";





export const TasksApp = () => {
  // UI state
  const [inputValue, setInputValue] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editText, setEditText] = useState("");

  // reducer
  const [state, dispatch] = useReducer(
    Taskreducer,
    undefined,
    getTaskInitialState
  );

  const {
    todos,
    completed: completedCount,
    length: totalCount
  } = state;

  const {
    showDeleteModal,
    todoToDelete,
    askDelete,
    cancelDelete,
    confirmDelete
  } = useConfirm();

  // actions
  const {
    addTodo,
    deleteTodo,
    editTodo,
    toggleTodo
  } = useTodoActions(dispatch);

  // persistencia
  useTodosStorage(todos, dispatch);

  // helpers UI
  const handleAdd = () => {
    addTodo(inputValue);
    setInputValue("");
  };

  const startEdit = (id: number, text: string) => {
    setEditingId(id);
    setEditText(text);
  };

  const confirmEdit = (id: number) => {
    editTodo(id, editText);
    setEditingId(null);
    setEditText("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAdd();
    }
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
    <div className="mx-auto max-w-2xl space-y-6">

      <TodoHeader />

      <TodoInput
        value={inputValue}
        onChange={setInputValue}
        onAdd={handleAdd}
        onKeyPress={handleKeyPress}
      />

      <TodoProgress
        completed={completedCount}
        total={totalCount}
      />

      <TodoList
        todos={todos}
        editingId={editingId}
        editText={editText}
        setEditText={setEditText}
        onToggle={toggleTodo}
        onEdit={confirmEdit}
        onStartEdit={startEdit}
        onAskDelete={askDelete}
      />
    </div>

    <ConfirmModal
      visible={showDeleteModal}
      onCancel={cancelDelete}
      onConfirm={() => {
        deleteTodo(todoToDelete!);
        confirmDelete();
      }}
    />
  </div>
  );
};