import patientData from "../../data/patients-full.ts";
import type {
  Patient,
  NonSensitivePatient,
  NewPatient,
  NewEntry,
} from "../types.ts";

const patients = patientData;

const getPatients = (): Patient[] => {
  return patients;
};

const getNonSensitivePatients = (): NonSensitivePatient[] => {
  return patients.map((patient) => ({
    id: patient.id,
    name: patient.name,
    dateOfBirth: patient.dateOfBirth,
    gender: patient.gender,
    occupation: patient.occupation,
  }));
};

const addPatient = (patient: NewPatient): Patient => {
  const newPatient = {
    id: crypto.randomUUID(),
    entries: [],
    ...patient,
  };

  patients.push(newPatient);
  return newPatient;
};

const findById = (id: string): Patient | undefined => {
  return patients.find((patient) => patient.id === id);
};

const addEntry = (id: string, entry: NewEntry): Patient => {
  const newEntry = {
    id: crypto.randomUUID(),
    ...entry,
  };

  const patient = findById(id);

  if (!patient) {
    throw new Error(`Patient id does not exist: ${id}`);
  }

  patient.entries.push(newEntry);
  return patient;
};

export default {
  getPatients,
  getNonSensitivePatients,
  addPatient,
  findById,
  addEntry,
};
