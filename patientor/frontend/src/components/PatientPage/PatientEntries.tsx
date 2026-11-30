import { useState, useEffect } from "react";
import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

import MedicalInformationIcon from "@mui/icons-material/MedicalInformation";

import { Diagnosis, Entry } from "../../types";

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
        <Typography variant="h6">entries</Typography>
      </Box>
      {entries.map((entry) => (
        <Box key={entry.id}>
          <Typography>
            {entry.date}{" "}
            <Typography component="span" sx={{ fontStyle: "italic" }}>
              {entry.description}
            </Typography>
          </Typography>
          <List>
            {entry.diagnosisCodes &&
              entry.diagnosisCodes.map((code) => (
                <ListItem disablePadding key={code}>
                  <ListItemIcon sx={{ minWidth: "auto", mx: 1.5 }}>
                    <MedicalInformationIcon />
                  </ListItemIcon>
                  <ListItemText>
                    {code} {diagnoses.find((d) => d.code === code)?.name}
                  </ListItemText>
                </ListItem>
              ))}
          </List>
        </Box>
      ))}
    </div>
  );
};

export default PatientEntries;
