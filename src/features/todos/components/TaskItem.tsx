import type { Todo } from "../types/todo";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Trash2 } from "lucide-react";

interface TaskItemProps {
  task: Todo;
  onDelete?: (id: string) => void;
  onToggle?: (id: string) => void;
}

export function TaskItem({ task, onDelete, onToggle }: TaskItemProps) {
  const statusClasses = task.completed
    ? "bg-emerald-500/10 text-emerald-700 dark:text-emerald-400"
    : "bg-amber-500/10 text-amber-800 dark:text-amber-400";

  return (
    <div
      className="
        group rounded-xl border bg-card/50
        px-4 py-3
        transition
        hover:-translate-y-[1px] hover:shadow-sm
        dark:hover:shadow-none
      "
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
        <div className="flex items-start gap-3 sm:items-center">
          <Checkbox
            checked={task.completed}
            onCheckedChange={() => onToggle?.(task.id)}
          />

          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h3
                className={[
                  "font-medium leading-6 transition",
                  task.completed
                    ? "text-muted-foreground line-through"
                    : "text-foreground",
                ].join(" ")}
              >
                {task.title}
              </h3>

              <Badge variant="secondary" className={`rounded-full ${statusClasses}`}>
                {task.completed ? "Completed" : "Pending"}
              </Badge>
            </div>

            {task.description && (
              <p className="mt-1 text-sm text-muted-foreground">
                {task.description}
              </p>
            )}
          </div>
        </div>

        <div className="sm:ml-auto">
          <Button
            onClick={() => onDelete?.(task.id)}
            variant="ghost"
            size="sm"
            className="
              text-muted-foreground hover:text-destructive
              opacity-100 sm:opacity-0 sm:group-hover:opacity-100
              transition
            "
          >
            <Trash2 className="mr-2 h-4 w-4" />
            Delete
          </Button>
        </div>
      </div>
    </div>
  );
}
