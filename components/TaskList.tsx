import type { PersonalTask } from "@/lib/types";

const STATUS_LABELS: Record<PersonalTask["status"], string> = {
  todo: "할 일",
  doing: "진행 중",
  done: "완료",
};

type TaskListProps = {
  tasks: PersonalTask[];
  selectedTaskId: string;
  onSelectTask: (id: string) => void;
};

export default function TaskList({
  tasks,
  selectedTaskId,
  onSelectTask,
}: TaskListProps) {
  if (tasks.length === 0) {
    return (
      <p className="rounded-lg border border-dashed border-zinc-300 px-4 py-8 text-center text-sm text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
        해당 상태의 작업이 없습니다.
      </p>
    );
  }

  return (
    <ul className="flex flex-col gap-2">
      {tasks.map((task) => {
        const isSelected = task.id === selectedTaskId;

        return (
          <li key={task.id}>
            <button
              type="button"
              onClick={() => onSelectTask(task.id)}
              className={`flex w-full items-start gap-3 rounded-lg border px-4 py-3 text-left transition-colors ${
                isSelected
                  ? "border-zinc-900 bg-zinc-50 dark:border-zinc-100 dark:bg-zinc-900"
                  : "border-zinc-200 bg-white hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950 dark:hover:border-zinc-600"
              }`}
            >
              <span
                className={`mt-0.5 text-base leading-none ${
                  task.important ? "text-amber-500" : "text-transparent"
                }`}
                aria-hidden={!task.important}
              >
                ★
              </span>
              <span className="min-w-0 flex-1">
                <span className="block truncate font-medium text-zinc-900 dark:text-zinc-50">
                  {task.title}
                </span>
                <span className="mt-1 block text-xs text-zinc-500 dark:text-zinc-400">
                  {STATUS_LABELS[task.status]}
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
