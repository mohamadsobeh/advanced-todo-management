import { TaskForm } from "./components/TaskForm";
import { TaskFilters } from "./components/TaskFilters";
import { TaskList } from "./components/TaskList";
import { DeleteConfirmDialog } from "./components/DeleteConfirmDialog";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { Badge } from "@/components/ui/badge";
import { useTodos } from "./hooks/useTodos";

export function TodoPage() {
  const {
    tasks,
    filter,
    filteredTasks,
    completedCount,
    selectedTask,
    showDeleteDialog,
    setFilter,
    handleTaskCreate,
    handleTaskDelete,
    handleConfirmDelete,
    handleTaskToggle,
    closeDeleteDialog,
  } = useTodos();

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-start sm:justify-between">
        <div className="text-center sm:text-left">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl lg:text-5xl">
            <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-violet-500 bg-clip-text text-transparent">
              My Tasks
            </span>
          </h1>

          <p className="mt-2 max-w-2xl text-sm text-muted-foreground sm:text-base">
            Stay organized and productive. Manage all your tasks in one place.
          </p>

          {/* Counters */}
          <div className="mt-4 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
            <Badge
              variant="secondary"
              className="rounded-full border bg-background/60 backdrop-blur px-3 py-1"
            >
              Total: <span className="ml-1 font-semibold">{tasks.length}</span>
            </Badge>

            <Badge
              variant="secondary"
              className="rounded-full border bg-emerald-500/10 px-3 py-1 text-emerald-700 dark:text-emerald-400"
            >
              Completed:{" "}
              <span className="ml-1 font-semibold">{completedCount}</span>
            </Badge>

            <Badge
              variant="secondary"
              className="rounded-full border bg-amber-500/10 px-3 py-1 text-amber-800 dark:text-amber-400"
            >
              Pending:{" "}
              <span className="ml-1 font-semibold">
                {tasks.length - completedCount}
              </span>
            </Badge>
          </div>
        </div>

        <ThemeToggle />
      </header>

      {/* Main Content */}
      <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
        {/* Add Task */}
        <section className="lg:col-span-1">
          <div className="rounded-2xl border bg-card/80 backdrop-blur supports-[backdrop-filter]:bg-card/70 p-6 shadow-sm dark:shadow-none transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-base font-semibold">Add New Task</h2>
              <span className="text-xs text-muted-foreground">✨ Quick add</span>
            </div>
            <TaskForm onTaskCreate={handleTaskCreate} />
          </div>
        </section>

        {/* Tasks */}
        <section className="lg:col-span-2">
          <div className="rounded-2xl border bg-card/80 backdrop-blur supports-[backdrop-filter]:bg-card/70 p-6 shadow-sm dark:shadow-none transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold">Tasks</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {completedCount} of {tasks.length} completed
                </p>
              </div>
            </div>

            <div className="mb-7">
              <TaskFilters value={filter} onChange={setFilter} />
            </div>

            <TaskList
              tasks={filteredTasks}
              onTaskDelete={handleTaskDelete}
              onTaskToggle={handleTaskToggle}
            />
          </div>
        </section>
      </div>

      {/* Delete Confirm */}
      <DeleteConfirmDialog
        isOpen={showDeleteDialog}
        onConfirm={handleConfirmDelete}
        onCancel={closeDeleteDialog}
        taskTitle={selectedTask?.title}
      />
    </div>
  );
}
