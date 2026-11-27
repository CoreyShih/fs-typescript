import React, { useState } from "react";
import type { NewDiaryEntry } from "../../../backend/src/types";

interface NewDiaryFormProps {
  createEntry: (entry: NewDiaryEntry) => void;
}

const NewDiaryForm = ({ createEntry }: NewDiaryFormProps) => {
  const [entry, setEntry] = useState({
    date: "",
    visibility: "",
    weather: "",
    comment: "",
  });

  const handleNewDiary = (event: React.SubmitEvent) => {
    event.preventDefault();
    createEntry(entry as NewDiaryEntry);
    setEntry({
      date: "",
      visibility: "",
      weather: "",
      comment: "",
    });
  };

  return (
    <div>
      <h2>Add new entry</h2>
      <form onSubmit={handleNewDiary}>
        <div>
          <label>
            date
            <input
              value={entry.date}
              onChange={({ target }) =>
                setEntry({ ...entry, date: target.value })
              }
            />
          </label>
        </div>
        <div>
          <label>
            visibility
            <input
              value={entry.visibility}
              onChange={({ target }) =>
                setEntry({ ...entry, visibility: target.value })
              }
            />
          </label>
        </div>
        <div>
          <label>
            weather
            <input
              value={entry.weather}
              onChange={({ target }) =>
                setEntry({ ...entry, weather: target.value })
              }
            />
          </label>
        </div>
        <div>
          <label>
            comment
            <input
              value={entry.comment}
              onChange={({ target }) =>
                setEntry({ ...entry, comment: target.value })
              }
            />
          </label>
        </div>
        <button type="submit">add</button>
      </form>
    </div>
  );
};

export default NewDiaryForm;
