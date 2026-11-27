import type { NonSensitiveDiaryEntry } from "../../../backend/src/types";
import Diary from "./Diary";

interface DiaryListProps {
  entries: NonSensitiveDiaryEntry[];
}

const DiaryList = ({ entries }: DiaryListProps) => {
  return (
    <div>
      <h2>Diary entries</h2>
      {entries.map((e) => (
        <Diary key={e.id} entry={e}></Diary>
      ))}
    </div>
  );
};

export default DiaryList;
