import type { TaskFilterValue } from "@/lib/types";

const FILTER_OPTIONS: { value: TaskFilterValue; label: string }[] = [
  { value: "all", label: "전체" },
  { value: "todo", label: "할 일" },
  { value: "doing", label: "진행 중" },
  { value: "done", label: "완료" },
];

type TaskFilterProps = {
  filter: TaskFilterValue;
  onFilterChange: (filter: TaskFilterValue) => void;
};

export default function TaskFilter({
  filter,
  onFilterChange,
}: TaskFilterProps) {
  return (
    <div className="flex flex-wrap gap-2">
      {FILTER_OPTIONS.map(({ value, label }) => (
        <button
          key={value}
          type="button"
          onClick={() => onFilterChange(value)}
          className={`rounded-full px-4 py-1.5 text-sm font-medium transition-colors ${
            filter === value
              ? "bg-zinc-900 text-white dark:bg-zinc-100 dark:text-zinc-900"
              : "bg-zinc-100 text-zinc-600 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
