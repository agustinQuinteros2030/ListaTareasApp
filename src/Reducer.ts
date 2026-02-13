import type { Todo } from "@/Interfaces/todo.interface";



interface TaskState {
  todos: Todo[]
  length: number
  completed: number
  pending: number
}

export type TaskAction =
  | { type: 'ADD_TODO'; payload: string }
  | { type: 'TOGGLE_TODO'; payload: number }
  | { type: 'DELETE_TODO'; payload: number }
  | { type: 'EDIT_TASK'; payload: number, text: string }
  | { type: "SET_ALL"; payload: Todo[] }

export const getTaskInitialState = (): TaskState => {
  return {
    todos: [],
    completed: 0,  //estado inicial
    pending: 0,
    length: 0

  }
}


export const Taskreducer = (
  state: TaskState,
  action: TaskAction
): TaskState => {
  switch (action.type) {

    case 'ADD_TODO': {

      const newTodo: Todo = {
        id: Date.now(),
        text: action.payload,
        completed: false
      }

      return {
        ...state,
        todos: [...state.todos, newTodo],
        length: state.length + 1,
        pending: state.pending + 1
      }
    }

    case 'TOGGLE_TODO': {
      const updatedTodos = state.todos.map(todo =>
        todo.id === action.payload
          ? { ...todo, completed: !todo.completed }
          : todo
      )

      const completed = updatedTodos.filter(t => t.completed).length
      const pending = updatedTodos.length - completed

      return {
        ...state,
        todos: updatedTodos,
        completed,
        pending
      }
    }

    case 'DELETE_TODO': {
      const filteredTodos = state.todos.filter(
        todo => todo.id !== action.payload
      )

      const completed = filteredTodos.filter(t => t.completed).length
      const pending = filteredTodos.length - completed

      return {
        ...state,
        todos: filteredTodos,
        length: filteredTodos.length,
        completed,
        pending
      }
    }
    case 'EDIT_TASK': {

      const updatedTodos = state.todos.map(todo =>
        todo.id === action.payload
          ? { ...todo, text: action.text }
          : todo
      )

      return {
        ...state,
        todos: updatedTodos
      }
    }

    case "SET_ALL": {
      const completed = action.payload.filter(t => t.completed).length;
      const pending = action.payload.length - completed;

      return {
        todos: action.payload,
        length: action.payload.length,
        completed,
        pending
      };
    }

    default:
      return state
  }
}
