import { useState, useEffect } from "react";
import type {
  NonSensitiveDiaryEntry,
  NewDiaryEntry,
} from "../../backend/src/types";
import diaryService from "./services/diaryService";
import DiaryList from "./components/DiaryList";
import NewDiaryForm from "./components/NewDiaryForm";
import Notification from "./components/Notification";

interface Issue {
  path: string[];
  message: string;
}

interface ValidationError {
  error: Issue[];
}

const isIssue = (issue: unknown): issue is Issue => {
  return (
    typeof issue === "object" &&
    issue !== null &&
    "path" in issue &&
    "message" in issue
  );
};

const isValidationError = (cause: unknown): cause is ValidationError => {
  if (typeof cause === "object" && cause !== null && "error" in cause) {
    const issues = cause.error;
    if (Array.isArray(issues) && issues.every((issue) => isIssue(issue))) {
      return true;
    }
  }

  return false;
};

const App = () => {
  const [diaries, setDiaries] = useState<NonSensitiveDiaryEntry[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    diaryService.getAll().then((initialDiaries) => setDiaries(initialDiaries));
  }, []);

  const createEntry = async (entry: NewDiaryEntry) => {
    try {
      const newEntry = await diaryService.create(entry);
      setDiaries(diaries.concat(newEntry));
    } catch (error: unknown) {
      if (error instanceof Error) {
        if (isValidationError(error.cause)) {
          const issues = error.cause.error
            .map((issue) => `Incorrect ${issue.path[0]}: ${issue.message}`)
            .join(", ");
          notify(issues);
        } else {
          notify(error.message);
        }
      } else {
        console.error(error);
      }
    }
  };

  const notify = (message: string) => {
    setErrorMessage(message);
    setTimeout(() => setErrorMessage(null), 5000);
  };

  return (
    <div>
      <Notification errorMessage={errorMessage} />
      <NewDiaryForm createEntry={createEntry} />
      <DiaryList entries={diaries} />
    </div>
  );
};

export default App;
