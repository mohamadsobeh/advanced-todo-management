import { useCallback, useEffect, useMemo, useState } from "react";
import type { Todo } from "../types/todo";
import type { FilterStatus } from "../components/TaskFilters";
import { generateTaskId } from "../utils/generateId";
import { loadTodos, saveTodos } from "../utils/storage";

export function useTodos() {
  const [tasks, setTasks] = useState<Todo[]>([]);
  const [filter, setFilter] = useState<FilterStatus>("all");
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState<string>("");

  const [hasLoaded, setHasLoaded] = useState(false);

  useEffect(() => {
    const savedTasks = loadTodos();
    setTasks(savedTasks);
    setHasLoaded(true);
  }, []);

 
  useEffect(() => {
    if (!hasLoaded) return;
    saveTodos(tasks);
  }, [tasks, hasLoaded]);

  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      if (filter === "completed") return task.completed;
      if (filter === "uncompleted") return !task.completed;
      return true;
    });
  }, [tasks, filter]);

  const completedCount = useMemo(
    () => tasks.filter((t) => t.completed).length,
    [tasks]
  );

  const handleTaskCreate = useCallback((title: string, description?: string) => {
    const trimmedTitle = title.trim();
    if (!trimmedTitle) return;

    const newTask: Todo = {
      id: generateTaskId(),
      title: trimmedTitle,
      description:
        description && description.trim() ? description.trim() : undefined,
      completed: false,
      createdAt: new Date(),
    };

    setTasks((prev) => [newTask, ...prev]);
  }, []);

  const handleTaskDelete = useCallback((id: string) => {
    setSelectedTaskId(id);
    setShowDeleteDialog(true);
  }, []);

  const handleConfirmDelete = useCallback(() => {
    if (!selectedTaskId) return;

    setTasks((prev) =>
      prev.filter((task) => task.id !== selectedTaskId)
    );

    setShowDeleteDialog(false);
    setSelectedTaskId(""); 
  }, [selectedTaskId]);

  const closeDeleteDialog = useCallback(() => {
    setShowDeleteDialog(false);
    setSelectedTaskId(""); 
  }, []);

  const handleTaskToggle = useCallback((id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  }, []);

  const selectedTask = useMemo(
    () => tasks.find((t) => t.id === selectedTaskId),
    [tasks, selectedTaskId]
  );

  return {
    // state
    tasks,
    filter,
    showDeleteDialog,
    selectedTaskId,

    // derived
    filteredTasks,
    completedCount,
    selectedTask,

    // setters
    setFilter,

    // actions
    handleTaskCreate,
    handleTaskDelete,
    handleConfirmDelete,
    handleTaskToggle,
    closeDeleteDialog,
  };
}
