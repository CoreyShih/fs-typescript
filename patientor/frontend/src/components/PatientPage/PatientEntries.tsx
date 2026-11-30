import { useState, useEffect } from "react";
import { Box, Typography } from "@mui/material";

import { Diagnosis, Entry } from "../../types";
import EntryDetails from "./EntryDetails";

import diagnosisService from "../../services/diagnoses";

interface Props {
  entries: Entry[];
}

const PatientEntries = ({ entries }: Props) => {
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([]);

  useEffect(() => {
    const fetchDiagnosisList = async () => {
      const diagnoses = await diagnosisService.getAll();
      setDiagnoses(diagnoses);
    };
    fetchDiagnosisList();
  }, []);

  return (
    <div>
      <Box sx={{ marginBottom: 1 }}>
        <Typography variant="h6">Entries</Typography>
      </Box>
      {entries.map((entry) => (
        <EntryDetails key={entry.id} entry={entry} diagnoses={diagnoses} />
      ))}
    </div>
  );
};

export default PatientEntries;
