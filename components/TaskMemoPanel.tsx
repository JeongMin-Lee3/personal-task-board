type TaskMemoPanelProps = {
  taskId: string | undefined;
  memo: string;
  onMemoChange: (id: string, memo: string) => void;
};

export default function TaskMemoPanel({
  taskId,
  memo,
  onMemoChange,
}: TaskMemoPanelProps) {
  const disabled = !taskId;

  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
      <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-50">
        작업 메모
      </h3>
      <textarea
        value={memo}
        onChange={(event) => {
          if (taskId) {
            onMemoChange(taskId, event.target.value);
          }
        }}
        disabled={disabled}
        placeholder={
          disabled ? "작업을 선택하면 메모를 입력할 수 있습니다." : "메모를 입력하세요."
        }
        rows={5}
        className="mt-3 w-full resize-y rounded-lg border border-zinc-200 bg-zinc-50 px-3 py-2 text-sm text-zinc-900 outline-none transition-colors placeholder:text-zinc-400 focus:border-zinc-400 focus:bg-white disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-50 dark:placeholder:text-zinc-500 dark:focus:border-zinc-500 dark:focus:bg-zinc-950"
      />
    </section>
  );
}
