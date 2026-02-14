import { Button } from "@/components/ui/button";


interface ConfirmModalProps {
  visible: boolean;
  onCancel: () => void;
  onConfirm: () => void;
  message?: string;
}

export const ConfirmModal = ({ visible, onCancel, onConfirm, message }: ConfirmModalProps) => {
  if (!visible) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-sm shadow-xl">
        <h3 className="text-lg font-semibold text-slate-800 mb-2">Eliminar tarea</h3>
        <p className="text-slate-600 mb-4">{message || "¿Seguro que querés eliminar esta tarea?"}</p>
        <div className="flex justify-end gap-2">
          <Button variant="ghost" onClick={onCancel}>Cancelar</Button>
          <Button className="bg-red-600 hover:bg-red-500 text-white" onClick={onConfirm}>Eliminar</Button>
        </div>
      </div>
    </div>
  );
};
