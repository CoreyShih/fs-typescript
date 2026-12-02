import { useState, SyntheticEvent } from "react";

import {
  Box,
  FormControl,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  OutlinedInput,
  Chip,
  Grid,
  Button,
  SelectChangeEvent,
} from "@mui/material";

import { Diagnosis, EntryFormValues, HealthCheckRating } from "../../types";

interface Props {
  diagnoses: Diagnosis[];
  onSubmit: (values: EntryFormValues) => void;
  onCancel: () => void;
}

interface RatingOption {
  value: HealthCheckRating;
  label: string;
}

const ratingNumbers = Object.values(HealthCheckRating).filter(
  (value) => typeof value === "number",
);
const ratingDescriptions = Object.values(HealthCheckRating).filter(
  (value) => typeof value === "string",
);
const ratingOptions: RatingOption[] = ratingNumbers.map((value, index) => ({
  value,
  label: ratingDescriptions[index],
}));

const AddEntryForm = ({ diagnoses, onSubmit, onCancel }: Props) => {
  // Base fields
  const [type, setType] = useState<EntryFormValues["type"]>("HealthCheck");
  const [date, setDate] = useState("");
  const [description, setDescription] = useState("");
  const [specialist, setSpecialist] = useState("");
  const [codes, setCodes] = useState<Array<Diagnosis["code"]>>([]);

  // HealthCheck fields
  const [rating, setRating] = useState(HealthCheckRating.Healthy);

  // OccupationalHealthcare fields
  const [employerName, setEmployerName] = useState("");
  const [sickLeaveStart, setSickLeaveStart] = useState("");
  const [sickLeaveEnd, setSickLeaveEnd] = useState("");

  // Hospital fields
  const [dischargeDate, setDischargeDate] = useState("");
  const [criteria, setCriteria] = useState("");

  const handleAddEntry = (event: SyntheticEvent) => {
    event.preventDefault();
    switch (type) {
      case "HealthCheck":
        onSubmit({
          description,
          date,
          specialist,
          diagnosisCodes: codes,
          type,
          healthCheckRating: rating,
        });
        break;
      case "OccupationalHealthcare":
        if (sickLeaveStart && sickLeaveEnd) {
          onSubmit({
            description,
            date,
            specialist,
            diagnosisCodes: codes,
            type,
            employerName,
            sickLeave: { startDate: sickLeaveStart, endDate: sickLeaveEnd },
          });
        } else {
          onSubmit({
            description,
            date,
            specialist,
            diagnosisCodes: codes,
            type,
            employerName,
          });
        }
        break;
      case "Hospital":
        onSubmit({
          description,
          date,
          specialist,
          diagnosisCodes: codes,
          type,
          discharge: { date: dischargeDate, criteria },
        });
        break;
      default:
        throw new Error(`Unhandled entry type: ${type satisfies never}`);
    }
  };

  const handleCodesChange = (event: SelectChangeEvent<typeof codes>) => {
    const {
      target: { value },
    } = event;
    setCodes(
      // On autofill we get a stringified value
      typeof value === "string" ? value.split(",") : value,
    );
  };

  const renderHealthCheckFields = () => {
    if (type !== "HealthCheck") {
      return null;
    }

    return (
      <FormControl fullWidth required sx={{ marginBottom: 1 }}>
        <InputLabel id="rating-label">Health Check Rating</InputLabel>
        <Select
          labelId="rating-label"
          label="Health Check Rating"
          value={rating}
          onChange={({ target }) => setRating(target.value)}
        >
          {ratingOptions.map((option) => (
            <MenuItem
              key={option.label}
              value={option.value}
            >{`${option.value} — ${option.label}`}</MenuItem>
          ))}
        </Select>
      </FormControl>
    );
  };

  const renderOccupationalHealthcareFields = () => {
    if (type !== "OccupationalHealthcare") {
      return null;
    }

    return (
      <>
        <TextField
          fullWidth
          required
          label="Employer name"
          value={employerName}
          onChange={({ target }) => setEmployerName(target.value)}
          sx={{ marginBottom: 1 }}
        />
        <FormControl fullWidth sx={{ marginBottom: 1 }}>
          <InputLabel shrink htmlFor="sick-leave-start-input">
            Sick leave start date
          </InputLabel>
          <OutlinedInput
            notched
            id="sick-leave-start-input"
            label="Sick leave start date"
            type="date"
            value={sickLeaveStart}
            onChange={({ target }) => setSickLeaveStart(target.value)}
          />
        </FormControl>
        <FormControl fullWidth sx={{ marginBottom: 1 }}>
          <InputLabel shrink htmlFor="sick-leave-end-input">
            Sick leave end date
          </InputLabel>
          <OutlinedInput
            notched
            id="sick-leave-end-input"
            label="Sick leave end date"
            type="date"
            value={sickLeaveEnd}
            onChange={({ target }) => setSickLeaveEnd(target.value)}
          />
        </FormControl>
      </>
    );
  };

  const renderHospitalFields = () => {
    if (type !== "Hospital") {
      return null;
    }

    return (
      <>
        <FormControl fullWidth required sx={{ marginBottom: 1 }}>
          <InputLabel shrink htmlFor="discharge-date-input">
            Discharge date
          </InputLabel>
          <OutlinedInput
            notched
            id="discharge-date-input"
            label="Discharge date"
            type="date"
            value={dischargeDate}
            onChange={({ target }) => setDischargeDate(target.value)}
          />
        </FormControl>
        <TextField
          fullWidth
          required
          label="Discharge criteria"
          value={criteria}
          onChange={({ target }) => setCriteria(target.value)}
          sx={{ marginBottom: 1 }}
        />
      </>
    );
  };

  return (
    <div>
      <form onSubmit={handleAddEntry}>
        <FormControl fullWidth required sx={{ marginBottom: 1 }}>
          <InputLabel id="entry-type-label">Entry type</InputLabel>
          <Select
            labelId="entry-type-label"
            label="Entry type"
            value={type}
            onChange={({ target }) => setType(target.value)}
          >
            <MenuItem value="HealthCheck">Health Check</MenuItem>
            <MenuItem value="OccupationalHealthcare">
              Occupational Healthcare
            </MenuItem>
            <MenuItem value="Hospital">Hospital</MenuItem>
          </Select>
        </FormControl>
        <FormControl fullWidth required sx={{ marginBottom: 1 }}>
          <InputLabel shrink htmlFor="date-input">
            Date
          </InputLabel>
          <OutlinedInput
            notched
            id="date-input"
            label="Date"
            type="date"
            value={date}
            onChange={({ target }) => setDate(target.value)}
          />
        </FormControl>
        <TextField
          fullWidth
          required
          label="Description"
          value={description}
          onChange={({ target }) => setDescription(target.value)}
          sx={{ marginBottom: 1 }}
        />
        <TextField
          fullWidth
          required
          label="Specialist"
          value={specialist}
          onChange={({ target }) => setSpecialist(target.value)}
          sx={{ marginBottom: 1 }}
        />
        <FormControl fullWidth sx={{ marginBottom: 1 }}>
          <InputLabel id="diagnosis-codes-label">Diagnosis codes</InputLabel>
          <Select
            labelId="diagnosis-codes-label"
            label="Diagnosis codes"
            multiple
            value={codes}
            onChange={handleCodesChange}
            renderValue={(selected) => (
              <Box sx={{ display: "flex", flexWrap: "wrap", gap: 0.5 }}>
                {selected.map((value) => (
                  <Chip key={value} label={value} />
                ))}
              </Box>
            )}
          >
            {diagnoses.map((d) => (
              <MenuItem key={d.code} value={d.code}>
                {`${d.code} — ${d.name}`}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
        {renderHealthCheckFields()}
        {renderOccupationalHealthcareFields()}
        {renderHospitalFields()}
        <Grid container justifyContent="space-between" sx={{ marginTop: 2 }}>
          <Grid size="auto">
            <Button
              color="secondary"
              variant="contained"
              type="button"
              onClick={onCancel}
            >
              Cancel
            </Button>
          </Grid>
          <Grid size="auto">
            <Button type="submit" variant="contained">
              Add
            </Button>
          </Grid>
        </Grid>
      </form>
    </div>
  );
};

export default AddEntryForm;
