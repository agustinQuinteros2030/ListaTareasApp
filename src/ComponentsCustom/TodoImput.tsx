
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Plus } from "lucide-react";

interface TodoInputProps {
  value: string;
  onChange: (text: string) => void;
  onAdd: () => void;
  onKeyPress: (e: React.KeyboardEvent) => void;
}

export const TodoInput = ({ value, onChange, onAdd, onKeyPress }: TodoInputProps) => (
  <div className="flex gap-2">
    <Input
      placeholder="Añade una nueva tarea..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      onKeyDown={onKeyPress}
      className="flex-1 border-slate-200 focus:border-slate-400 focus:ring-slate-400"
    />
    <Button onClick={onAdd} className="bg-slate-800 hover:bg-slate-700 text-white px-4">
      <Plus className="w-4 h-4" />
    </Button>
  </div>
);