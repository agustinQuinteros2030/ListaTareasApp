import { Button } from "@/components/ui/button";
import { Trash2, Pencil, Save } from "lucide-react";

interface TodoItemProps {
  id: number;
  text: string;
  completed: boolean;
  isEditing: boolean;
  editText: string;
  setEditText: (text: string) => void;
  onToggle: (id: number) => void;
  onEdit: (id: number, text: string) => void;
  onStartEdit: (id: number, text: string) => void;
  onAskDelete: (id: number) => void;
}

export const TodoItem = ({
  id,
  text,
  completed,
  isEditing,
  editText,
  setEditText,
  onToggle,
  onEdit,
  onStartEdit,
  onAskDelete
}: TodoItemProps) => {
  return (
    <div className="flex items-center justify-between gap-2 p-3 border rounded-lg bg-white">
      
      {/* IZQUIERDA */}
      <div className="flex items-center gap-2 flex-1">
        <input
          type="checkbox"
          checked={completed}
          onChange={() => onToggle(id)}
        />

        {isEditing ? (
          <input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="border rounded px-2 py-1 w-full"
            autoFocus
          />
        ) : (
          <span
            className={`cursor-pointer ${
              completed ? "line-through text-slate-400" : ""
            }`}
            onDoubleClick={() => onStartEdit(id, text)}
          >
            {text}
          </span>
        )}
      </div>

      {/* DERECHA */}
      <div className="flex gap-1">
        {!isEditing ? (
          <Button
            size="icon"
            variant="ghost"
            onClick={() => onStartEdit(id, text)}
          >
            <Pencil className="w-4 h-4" />
          </Button>
        ) : (
          <Button
            size="icon"
            variant="ghost"
            onClick={() => onEdit(id, editText)}
          >
            <Save className="w-4 h-4 text-green-600" />
          </Button>
        )}

        <Button
          size="icon"
          variant="ghost"
          onClick={() => onAskDelete(id)}
        >
          <Trash2 className="w-4 h-4 text-red-500" />
        </Button>
      </div>
    </div>
  );
};
