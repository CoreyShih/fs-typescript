import type { NonSensitiveDiaryEntry } from "../../../backend/src/types";

interface DiaryProps {
  entry: NonSensitiveDiaryEntry;
}

const Diary = ({ entry }: DiaryProps) => {
  return (
    <div>
      <h3>{entry.date}</h3>
      <div>visibility: {entry.visibility}</div>
      <div>weather: {entry.weather}</div>
    </div>
  );
};

export default Diary;
