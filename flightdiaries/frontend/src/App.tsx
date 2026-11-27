import { useState, useEffect } from "react";
import type { NonSensitiveDiaryEntry } from "../../backend/src/types";
import diaryService from "./services/diaryService";
import DiaryList from "./components/DiaryList";

const App = () => {
  const [diaries, setDiaries] = useState<NonSensitiveDiaryEntry[]>([]);

  useEffect(() => {
    diaryService.getAll().then((initialDiaries) => setDiaries(initialDiaries));
  }, []);

  return (
    <div>
      <h2>Diary entries</h2>
      <DiaryList entries={diaries} />
    </div>
  );
};

export default App;
