import { useState, useEffect } from "react";
import type {
  NonSensitiveDiaryEntry,
  NewDiaryEntry,
} from "../../backend/src/types";
import diaryService from "./services/diaryService";
import DiaryList from "./components/DiaryList";
import NewDiaryForm from "./components/NewDiaryForm";

const App = () => {
  const [diaries, setDiaries] = useState<NonSensitiveDiaryEntry[]>([]);

  useEffect(() => {
    diaryService.getAll().then((initialDiaries) => setDiaries(initialDiaries));
  }, []);

  const createEntry = async (entry: NewDiaryEntry) => {
    const newEntry = await diaryService.create(entry);
    setDiaries(diaries.concat(newEntry));
  };

  return (
    <div>
      <NewDiaryForm createEntry={createEntry} />
      <DiaryList entries={diaries} />
    </div>
  );
};

export default App;
