import { useState } from "react";

export const useConfirm = () => {
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [todoToDelete, setTodoToDelete] = useState<number | null>(null);

  const askDelete = (id: number) => {
    setTodoToDelete(id);
    setShowDeleteModal(true);
  };

  const cancelDelete = () => {
    setTodoToDelete(null);
    setShowDeleteModal(false);
  };

  const confirmDelete = () => {
    setShowDeleteModal(false);
  };

  return {
    showDeleteModal,
    todoToDelete,
    askDelete,
    cancelDelete,
    confirmDelete
  };
};
