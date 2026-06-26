export type TaskStatus = "todo" | "doing" | "done";

export type PersonalTask = {
  id: string;
  title: string;
  status: TaskStatus;
  important: boolean;
  memo: string;
};

export type TaskFilterValue = "all" | TaskStatus;
