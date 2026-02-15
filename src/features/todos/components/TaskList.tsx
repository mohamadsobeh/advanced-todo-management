import type { Todo } from "../types/todo";
import { TaskItem } from "./TaskItem";
import { ClipboardList } from "lucide-react";

interface TaskListProps {
  tasks: Todo[];
  onTaskDelete?: (id: string) => void;
  onTaskToggle?: (id: string) => void;
}

export function TaskList({ tasks, onTaskDelete, onTaskToggle }: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <div className="rounded-2xl border bg-muted/30 p-10 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-600 dark:text-violet-400">
          <ClipboardList className="h-6 w-6" />
        </div>
        <h3 className="text-base font-semibold">No tasks yet</h3>
        <p className="mx-auto mt-2 max-w-sm text-sm text-muted-foreground">
          Add your first task from the left panel. Keep it short, clear, and actionable.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {tasks.map((task) => (
        <TaskItem
          key={task.id}
          task={task}
          onDelete={onTaskDelete}
          onToggle={onTaskToggle}
        />
      ))}
    </div>
  );
}
