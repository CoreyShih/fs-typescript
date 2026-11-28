import React, { useState } from "react";
import {
  Weather,
  Visibility,
  type NewDiaryEntry,
} from "../../../backend/src/types";

interface NewDiaryFormProps {
  createEntry: (entry: NewDiaryEntry) => void;
}

const isVisibility = (value: string): value is Visibility => {
  return (Object.values(Visibility) as string[]).includes(value);
};

const isWeather = (value: string): value is Weather => {
  return (Object.values(Weather) as string[]).includes(value);
};

const NewDiaryForm = ({ createEntry }: NewDiaryFormProps) => {
  const defaultEntry: NewDiaryEntry = {
    date: new Date().toLocaleDateString("en-CA"),
    visibility: "ok",
    weather: "sunny",
    comment: "",
  };

  const [entry, setEntry] = useState(defaultEntry);

  const handleNewDiary = (event: React.SubmitEvent) => {
    event.preventDefault();
    createEntry(entry);
    setEntry({ ...defaultEntry });
  };

  const handleVisibilityChange = (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    if (isVisibility(event.target.value)) {
      setEntry({ ...entry, visibility: event.target.value });
    }
  };

  const handleWeatherChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (isWeather(event.target.value)) {
      setEntry({ ...entry, weather: event.target.value });
    }
  };

  return (
    <div>
      <h2>Add new entry</h2>
      <form onSubmit={handleNewDiary}>
        <div>
          <label>
            date
            <input
              type="date"
              value={entry.date}
              onChange={({ target }) =>
                setEntry({ ...entry, date: target.value })
              }
            />
          </label>
        </div>
        <div>
          visibility
          {Object.values(Visibility).map((v) => (
            <label key={v}>
              <input
                type="radio"
                name="visibility"
                value={v}
                checked={entry.visibility === v}
                onChange={handleVisibilityChange}
              />
              {v}
            </label>
          ))}
        </div>
        <div>
          weather
          {Object.values(Weather).map((w) => (
            <label key={w}>
              <input
                type="radio"
                name="weather"
                value={w}
                checked={entry.weather === w}
                onChange={handleWeatherChange}
              />
              {w}
            </label>
          ))}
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
