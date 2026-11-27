import type { NonSensitiveDiaryEntry } from "../../../backend/src/types";

const baseUrl = "/api/diaries";

const getAll = async () => {
  const response = await fetch(baseUrl);

  if (!response.ok) {
    throw new Error("Failed to fetch diary entries");
  }

  return (await response.json()) as NonSensitiveDiaryEntry[];
};

export default { getAll };
