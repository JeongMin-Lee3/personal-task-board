import type { PersonalTask } from "./types";

export const initialTasks: PersonalTask[] = [
  {
    id: "1",
    title: "프로젝트 요구사항 정리",
    status: "todo",
    important: true,
    memo: "필수 화면과 상태 구조를 먼저 확인한다.",
  },
  {
    id: "2",
    title: "컴포넌트 구조 설계",
    status: "doing",
    important: false,
    memo: "PersonalTaskBoard 아래에 Filter, List, Detail, MemoPanel을 둔다.",
  },
  {
    id: "3",
    title: "완료 처리 기능 구현",
    status: "doing",
    important: true,
    memo: "선택한 작업의 status를 done으로 변경한다.",
  },
  {
    id: "4",
    title: "UI 스타일 다듬기",
    status: "done",
    important: false,
    memo: "목록과 상세 영역의 레이아웃을 정리했다.",
  },
  {
    id: "5",
    title: "로컬 mock 데이터 검증",
    status: "todo",
    important: false,
    memo: "",
  },
];
