"use client";

import { useMemo, useState } from "react";
import TaskDetail from "@/components/TaskDetail";
import TaskFilter from "@/components/TaskFilter";
import TaskList from "@/components/TaskList";
import TaskMemoPanel from "@/components/TaskMemoPanel";
import { initialTasks } from "@/lib/mockTasks";
import type { TaskFilterValue } from "@/lib/types";

export default function PersonalTaskBoard() {
  const [tasks, setTasks] = useState(initialTasks);
  const [selectedTaskId, setSelectedTaskId] = useState(initialTasks[0].id);
  const [filter, setFilter] = useState<TaskFilterValue>("all");

  const filteredTasks = useMemo(
    () =>
      filter === "all" ? tasks : tasks.filter((task) => task.status === filter),
    [tasks, filter],
  );

  const selectedTask = useMemo(
    () => tasks.find((task) => task.id === selectedTaskId),
    [tasks, selectedTaskId],
  );

  const handleToggleImportant = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, important: !task.important } : task,
      ),
    );
  };

  const handleMarkComplete = (id: string) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id ? { ...task, status: "done" } : task,
      ),
    );
  };

  const handleMemoChange = (id: string, memo: string) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === id ? { ...task, memo } : task)),
    );
  };

  return (
    <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-10 sm:px-6 lg:px-8">
      <header>
        <h1 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          개인 작업 관리 보드
        </h1>
        <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
          mock 데이터로 작업 상태를 필터링하고, 상세 정보와 메모를 관리합니다.
        </p>
      </header>

      <TaskFilter filter={filter} onFilterChange={setFilter} />

      <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)]">
        <section>
          <h2 className="mb-3 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
            작업 목록
          </h2>
          <TaskList
            tasks={filteredTasks}
            selectedTaskId={selectedTaskId}
            onSelectTask={setSelectedTaskId}
          />
        </section>

        <div className="flex flex-col gap-6">
          <section>
            <h2 className="mb-3 text-sm font-semibold text-zinc-700 dark:text-zinc-300">
              작업 상세
            </h2>
            <TaskDetail
              task={selectedTask}
              onToggleImportant={handleToggleImportant}
              onMarkComplete={handleMarkComplete}
            />
          </section>

          <TaskMemoPanel
            taskId={selectedTask?.id}
            memo={selectedTask?.memo ?? ""}
            onMemoChange={handleMemoChange}
          />
        </div>
      </div>
    </div>
  );
}
