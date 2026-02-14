import type { Todo } from "@/Interfaces/todo.interface";
import { TodoItem } from "./TodoItem";

interface TodoListProps {
  todos: Todo[];
  editingId: number | null;
  editText: string;
  setEditText: (text: string) => void;
  onToggle: (id: number) => void;
  onEdit: (id: number, text: string) => void;
  onStartEdit: (id: number, text: string) => void;
  onAskDelete: (id: number) => void;
}

export const TodoList = ({
  todos,
  editingId,
  editText,
  setEditText,
  onToggle,
  onEdit,
  onStartEdit,
  onAskDelete,
}: TodoListProps) => {
  return (
    <>
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          id={todo.id}
          text={todo.text}
          completed={todo.completed}
          onToggle={onToggle}
          onEdit={onEdit}
          onStartEdit={onStartEdit}
          onAskDelete={onAskDelete}
          isEditing={editingId === todo.id}
          editText={editText}
          setEditText={setEditText}
        />
      ))}
    </>
  );
};
