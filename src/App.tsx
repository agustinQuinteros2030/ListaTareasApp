import { useReducer, useState } from "react";
import { getTaskInitialState, Taskreducer } from "./Reducer";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Input } from "./components/ui/input";
import { Button } from "./components/ui/button";
import { Plus, Check } from "lucide-react";
import { Checkbox } from "./components/ui/checkbox";
import { useTodosStorage } from "./CustomHooks/UseStorage";
import { useTodoActions } from "./CustomHooks/UseTodoAction";
import { useConfirm } from "./CustomHooks/UseConfirm";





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

 /* const startEdit = (id: number, text: string) => {
    setEditingId(id);
    setEditText(text);
  };

  const confirmEdit = (id: number) => {
    editTodo(id, editText);
    setEditingId(null);
    setEditText("");
  };*/

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleAdd();
    }
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 p-4">
      <div className="mx-auto max-w-2xl">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-bold text-slate-800 mb-2">
            Lista de Tareas
          </h1>
          <p className="text-slate-600">
            Mantén tus tareas organizadas y consigue hacerlas
          </p>
        </div>

        <Card className="mb-6 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardContent className="p-6">
            <div className="flex gap-2">
              <Input
                placeholder="Añade una nueva tarea..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyPress}
                className="flex-1 border-slate-200 focus:border-slate-400 focus:ring-slate-400"
              />
              <Button
                onClick={handleAdd}
                className="bg-slate-800 hover:bg-slate-700 text-white px-4"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {totalCount > 0 && (
          <Card className="mb-6 shadow-lg border-0 bg-white/80 backdrop-blur-sm">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-semibold text-slate-700">
                Progreso
              </CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <div className="flex items-center justify-between text-sm text-slate-600 mb-2">
                <span>
                  {completedCount} de {totalCount} completadas
                </span>
                <span>{Math.round((completedCount / totalCount) * 100)}%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div
                  className=" from-green-400 to-green-500 h-2 rounded-full transition-all duration-300 ease-out"
                  style={{ width: `${(completedCount / totalCount) * 100}%` }}
                />
              </div>
            </CardContent>
          </Card>
        )}

        <Card className="shadow-lg border-0 bg-white/80 backdrop-blur-sm">
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-slate-700">
              Tareas
            </CardTitle>
          </CardHeader>
          <CardContent>
            {todos.length === 0 ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 mx-auto mb-4 bg-slate-100 rounded-full flex items-center justify-center">
                  <Check className="w-8 h-8 text-slate-400" />
                </div>
                <p className="text-slate-500 text-lg mb-2">No hay tareas</p>
                <p className="text-slate-400 text-sm">
                  Añade una tarea arriba para empezar
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                {todos.map((todo) => (
                  <div
                    key={todo.id}
                    className={`flex items-center gap-3 p-3 rounded-lg border transition-all duration-200 ${todo.completed
                      ? 'bg-slate-50 border-slate-200'
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:shadow-sm'
                      }`}
                  >
                    <Checkbox
                      checked={todo.completed}
                      onCheckedChange={() => toggleTodo(todo.id)}
                      className="data-[state=checked]:bg-green-500 data-[state=checked]:border-green-500"



                    />

                    {editingId === todo.id ? (
                      <Input
                        value={editText}
                        onChange={(e) => setEditText(e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            editTodo(todo.id, editText);
                            setEditingId(null);
                            setEditText('');
                          }
                        }}
                        className="flex-1"
                        autoFocus
                      />
                    ) : (
                      <span
                        className={`flex-1 transition-all duration-200 ${todo.completed
                          ? 'text-slate-500 line-through'
                          : 'text-slate-800'
                          }`}
                      >
                        {todo.text}
                      </span>
                    )}

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => {
                        if (editingId === todo.id) {
                          editTodo(todo.id, editText);
                          setEditingId(null);
                          setEditText('');
                        } else {
                          setEditingId(todo.id);
                          setEditText(todo.text);
                        }
                      }}
                      className="text-slate-400 hover:text-blue-500 hover:bg-blue-50 h-8 px-2"
                    >
                      {editingId === todo.id ? 'Guardar' : 'Editar'}
                    </Button>


                    <Button
                      variant="ghost"
                      size="sm"
                      className="text-slate-400 hover:text-red-500 hover:bg-red-50 h-8 px-2"
                      onClick={() => askDelete(todo.id)}
                    >
                      Eliminar
                    </Button>



                  </div>
                )



                )}

                {showDeleteModal && (
                  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                    <div className="bg-white rounded-lg p-6 w-full max-w-sm shadow-xl">
                      <h3 className="text-lg font-semibold text-slate-800 mb-2">
                        Eliminar tarea
                      </h3>

                      <p className="text-slate-600 mb-4">
                        ¿Seguro que querés eliminar esta tarea? {}
                      </p>

                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" onClick={cancelDelete}>
                          Cancelar
                        </Button>

                        <Button
                          className="bg-red-600 hover:bg-red-500 text-white"
                          onClick={() => {
                            deleteTodo(todoToDelete!);
                            confirmDelete();
                          }}
                        >
                          Eliminar
                        </Button>
                      </div>
                    </div>
                  </div>
                )}



              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
};