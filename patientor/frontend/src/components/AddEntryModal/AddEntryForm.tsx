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
