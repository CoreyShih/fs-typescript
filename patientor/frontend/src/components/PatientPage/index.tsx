import { useState, useEffect } from "react";
import { useMatch } from "react-router-dom";
import { Box, Typography } from "@mui/material";

import MaleIcon from "@mui/icons-material/Male";
import FemaleIcon from "@mui/icons-material/Female";
import TransgenderIcon from "@mui/icons-material/Transgender";

import { Patient } from "../../types";
import PatientEntries from "./PatientEntries";

import patientService from "../../services/patients";

const PatientPage = () => {
  const [patient, setPatient] = useState<Patient | null>(null);
  const match = useMatch("/patients/:id");

  useEffect(() => {
    const fetchPatient = async () => {
      if (match?.params.id) {
        const patient = await patientService.getById(match.params.id);
        setPatient(patient);
      }
    };
    fetchPatient();
  }, [match]);

  if (!patient) {
    return null;
  }

  const genderIcon = (patient: Patient) => {
    switch (patient.gender) {
      case "male":
        return <MaleIcon />;
      case "female":
        return <FemaleIcon />;
      case "other":
        return <TransgenderIcon />;
      default:
        throw new Error(`Unhandled gender: ${patient.gender satisfies never}`);
    }
  };

  return (
    <div>
      <Box sx={{ marginBottom: 1 }}>
        <Typography
          variant="h5"
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
          }}
        >
          {patient.name} {genderIcon(patient)}
        </Typography>
      </Box>
      <Box sx={{ marginBottom: 1 }}>
        <Typography>ssn: {patient.ssn}</Typography>
        <Typography>occupation: {patient.occupation}</Typography>
        <Typography>date of birth: {patient.dateOfBirth}</Typography>
      </Box>
      {patient.entries && <PatientEntries entries={patient.entries} />}
    </div>
  );
};

export default PatientPage;
