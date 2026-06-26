import type { PersonalTask } from "@/lib/types";

const STATUS_LABELS: Record<PersonalTask["status"], string> = {
  todo: "할 일",
  doing: "진행 중",
  done: "완료",
};

type TaskDetailProps = {
  task: PersonalTask | undefined;
  onToggleImportant: (id: string) => void;
  onMarkComplete: (id: string) => void;
};

export default function TaskDetail({
  task,
  onToggleImportant,
  onMarkComplete,
}: TaskDetailProps) {
  if (!task) {
    return (
      <section className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          작업을 선택하면 상세 정보가 표시됩니다.
        </p>
      </section>
    );
  }

  const isDone = task.status === "done";

  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0 flex-1">
          <p className="text-xs font-medium uppercase tracking-wide text-zinc-500 dark:text-zinc-400">
            {STATUS_LABELS[task.status]}
          </p>
          <h2 className="mt-1 text-xl font-semibold text-zinc-900 dark:text-zinc-50">
            {task.title}
          </h2>
        </div>
        {task.important && (
          <span className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-medium text-amber-700 dark:bg-amber-950 dark:text-amber-300">
            중요
          </span>
        )}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={() => onToggleImportant(task.id)}
          className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
            task.important
              ? "bg-amber-100 text-amber-800 hover:bg-amber-200 dark:bg-amber-950 dark:text-amber-200 dark:hover:bg-amber-900"
              : "bg-zinc-100 text-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 dark:text-zinc-200 dark:hover:bg-zinc-700"
          }`}
        >
          {task.important ? "중요 해제" : "중요 표시"}
        </button>
        <button
          type="button"
          onClick={() => onMarkComplete(task.id)}
          disabled={isDone}
          className="rounded-lg bg-zinc-900 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-zinc-700 disabled:cursor-not-allowed disabled:bg-zinc-300 disabled:text-zinc-500 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300 dark:disabled:bg-zinc-800 dark:disabled:text-zinc-500"
        >
          {isDone ? "완료됨" : "완료 처리"}
        </button>
      </div>
    </section>
  );
}
