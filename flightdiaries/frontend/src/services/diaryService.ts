import type {
  DiaryEntry,
  NonSensitiveDiaryEntry,
  NewDiaryEntry,
} from "../../../backend/src/types";

const baseUrl = "/api/diaries";

const getAll = async () => {
  const response = await fetch(baseUrl);

  if (!response.ok) {
    throw new Error("Failed to fetch diary entries");
  }

  return (await response.json()) as NonSensitiveDiaryEntry[];
};

const create = async (obj: NewDiaryEntry) => {
  const options = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(obj),
  };

  const response = await fetch(baseUrl, options);
  const data: unknown = await response.json();

  if (!response.ok) {
    throw new Error("Failed to create diary entry", {
      cause: data,
    });
  }

  return data as DiaryEntry;
};

export default { getAll, create };
