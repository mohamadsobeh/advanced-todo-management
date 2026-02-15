import type { Todo } from '../types/todo';

const TODOS_KEY = 'todos';

interface StoredTodo extends Omit<Todo, 'createdAt'> {
  createdAt: string;
}

export function loadTodos(): Todo[] {
  try {
    const data = localStorage.getItem(TODOS_KEY);
    if (!data) return [];

    const parsed: StoredTodo[] = JSON.parse(data);

    const todos: Todo[] = parsed.map((todo) => ({
      ...todo,
      createdAt: new Date(todo.createdAt),
    }));

    // ✅ Sort newest first (latest createdAt on top)
    return todos.sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  } catch (error) {
    console.error('Failed to load todos:', error);
    return [];
  }
}

export function saveTodos(todos: Todo[]): void {
  try {
    const toStore: StoredTodo[] = todos.map((todo) => ({
      ...todo,
      createdAt:
        todo.createdAt instanceof Date
          ? todo.createdAt.toISOString()
          : new Date(todo.createdAt).toISOString(),
    }));

    localStorage.setItem(TODOS_KEY, JSON.stringify(toStore));
  } catch (error) {
    console.error('Failed to save todos:', error);
  }
}
