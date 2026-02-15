import { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Plus } from "lucide-react";

interface TaskFormProps {
  onTaskCreate?: (title: string, description?: string) => void;
}

export function TaskForm({ onTaskCreate }: TaskFormProps) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();

      const trimmedTitle = title.trim();
      if (!trimmedTitle) return;

      onTaskCreate?.(trimmedTitle, description);
      setTitle("");
      setDescription("");
    },
    [title, description, onTaskCreate]
  );

  const isDisabled = title.trim().length === 0;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">Task Title</label>
        <Input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Enter task title..."
          className="
            rounded-xl
            focus-visible:ring-2 focus-visible:ring-violet-500/40
            focus-visible:ring-offset-2 focus-visible:ring-offset-background
          "
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-medium text-foreground">
          Description <span className="text-muted-foreground">(Optional)</span>
        </label>
        <Textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add more details..."
          rows={3}
          className="
            rounded-xl
            focus-visible:ring-2 focus-visible:ring-violet-500/40
            focus-visible:ring-offset-2 focus-visible:ring-offset-background
          "
        />
      </div>

      <Button
        type="submit"
        disabled={isDisabled}
        className="
          w-full gap-2 rounded-xl
          bg-gradient-to-r from-violet-600 to-indigo-600 text-white
          hover:from-violet-500 hover:to-indigo-500
          transition
          shadow-sm hover:shadow
          disabled:opacity-60 disabled:hover:shadow-sm
        "
      >
        <Plus className="h-4 w-4" />
        Add Task
      </Button>

      <p className="text-xs text-muted-foreground">
        Title is required. Description is optional.
      </p>
    </form>
  );
}
