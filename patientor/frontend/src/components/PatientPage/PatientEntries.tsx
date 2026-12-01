import React, { useState, useEffect } from "react";
import { Box, Typography, Button } from "@mui/material";
import axios from "axios";

import { Diagnosis, EntryFormValues, Patient } from "../../types";
import EntryDetails from "./EntryDetails";
import AddEntryModal from "../AddEntryModal";

import diagnosisService from "../../services/diagnoses";
import patientService from "../../services/patients";

interface Props {
  patient: Patient;
  setPatient: React.Dispatch<React.SetStateAction<Patient | null>>;
}

const PatientEntries = ({ patient, setPatient }: Props) => {
  const [diagnoses, setDiagnoses] = useState<Diagnosis[]>([]);
  const [modalOpen, setModalOpen] = useState<boolean>(false);
  const [error, setError] = useState<string>();

  useEffect(() => {
    const fetchDiagnosisList = async () => {
      const diagnoses = await diagnosisService.getAll();
      setDiagnoses(diagnoses);
    };
    fetchDiagnosisList();
  }, []);

  const openModal = (): void => setModalOpen(true);

  const closeModal = (): void => {
    setModalOpen(false);
    setError(undefined);
  };

  const handleSubmitNewEntry = async (values: EntryFormValues) => {
    try {
      const updatedPatient = await patientService.addEntry(patient.id, values);
      setPatient(updatedPatient);
      setModalOpen(false);
    } catch (e: unknown) {
      if (axios.isAxiosError(e)) {
        if (e?.response?.data && typeof e?.response?.data === "string") {
          const message = e.response.data.replace(
            "Something went wrong. Error: ",
            "",
          );
          console.error(message);
          setError(message);
        } else {
          setError("Unrecognized axios error");
        }
      } else {
        console.error("Unknown error", e);
        setError("Unknown error");
      }
    }
  };

  if (!patient.entries) {
    return null;
  }

  return (
    <div>
      <Box sx={{ marginBottom: 1 }}>
        <Typography variant="h6">Entries</Typography>
      </Box>
      {patient.entries.map((entry) => (
        <EntryDetails key={entry.id} entry={entry} diagnoses={diagnoses} />
      ))}
      <AddEntryModal
        diagnoses={diagnoses}
        modalOpen={modalOpen}
        onSubmit={handleSubmitNewEntry}
        onClose={closeModal}
        error={error}
      />
      <Button variant="contained" onClick={openModal} sx={{ marginTop: 1 }}>
        Add New Entry
      </Button>
    </div>
  );
};

export default PatientEntries;
