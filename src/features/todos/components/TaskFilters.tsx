import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";

export type FilterStatus = "all" | "uncompleted" | "completed";

interface TaskFiltersProps {
  value: FilterStatus;
  onChange: (status: FilterStatus) => void;
}

export function TaskFilters({ value, onChange }: TaskFiltersProps) {
  return (
    <Tabs
      value={value}
      onValueChange={(v) => onChange(v as FilterStatus)}
      className="w-full"
    >
      <TabsList className="grid w-full grid-cols-3 rounded-full bg-muted/60 p-1">
        <TabsTrigger
          value="all"
          className="
            rounded-full
            transition
            data-[state=active]:bg-background
            data-[state=active]:shadow-sm
            data-[state=active]:ring-1 data-[state=active]:ring-foreground/5
          "
        >
          All
        </TabsTrigger>

        <TabsTrigger
          value="uncompleted"
          className="
            rounded-full
            transition
            data-[state=active]:bg-background
            data-[state=active]:shadow-sm
            data-[state=active]:ring-1 data-[state=active]:ring-foreground/5
          "
        >
          Pending
        </TabsTrigger>

        <TabsTrigger
          value="completed"
          className="
            rounded-full
            transition
            data-[state=active]:bg-background
            data-[state=active]:shadow-sm
            data-[state=active]:ring-1 data-[state=active]:ring-foreground/5
          "
        >
          Completed
        </TabsTrigger>
      </TabsList>
    </Tabs>
  );
}
