import {
  Typography,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

import MedicalInformationIcon from "@mui/icons-material/MedicalInformation";
import MedicalServicesIcon from "@mui/icons-material/MedicalServices";
import WorkIcon from "@mui/icons-material/Work";
import LocalHospitalIcon from "@mui/icons-material/LocalHospital";
import FavoriteIcon from "@mui/icons-material/Favorite";

import {
  HealthCheckEntry,
  OccupationalHealthcareEntry,
  HospitalEntry,
  Entry,
  Diagnosis,
} from "../../types";

interface DiagnosisListProps {
  diagnosisCodes: Array<Diagnosis["code"]>;
  diagnoses: Diagnosis[];
}

const DiagnosisList = ({ diagnosisCodes, diagnoses }: DiagnosisListProps) => {
  return (
    <List>
      {diagnosisCodes.map((code) => (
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
  );
};

interface HealthCheckDetailsProps {
  entry: HealthCheckEntry;
  diagnoses: Diagnosis[];
}

const HealthCheckDetails = ({ entry, diagnoses }: HealthCheckDetailsProps) => {
  const iconColor = () => {
    switch (entry.healthCheckRating) {
      case 0:
        return "green";
      case 1:
        return "yellow";
      case 2:
        return "orange";
      case 3:
        return "red";
      default:
        throw new Error(
          `Unhandled health check rating: ${entry.healthCheckRating satisfies never}`,
        );
    }
  };

  return (
    <Card variant="outlined" sx={{ my: 1.5 }}>
      <CardContent>
        <Typography>
          {entry.date} <MedicalServicesIcon />
        </Typography>
        <Typography sx={{ fontStyle: "italic" }}>
          {entry.description}
        </Typography>
        {entry.diagnosisCodes && (
          <DiagnosisList
            diagnosisCodes={entry.diagnosisCodes}
            diagnoses={diagnoses}
          />
        )}
        <FavoriteIcon sx={{ color: iconColor() }} />
        <Typography>Diagnosed by {entry.specialist}</Typography>
      </CardContent>
    </Card>
  );
};

interface OccupationalHealthcareDetailsProps {
  entry: OccupationalHealthcareEntry;
  diagnoses: Diagnosis[];
}

const OccupationalHealthcareDetails = ({
  entry,
  diagnoses,
}: OccupationalHealthcareDetailsProps) => {
  return (
    <Card variant="outlined" sx={{ my: 1.5 }}>
      <CardContent>
        <Typography>
          {entry.date} <WorkIcon />{" "}
          <Typography component="span" sx={{ fontStyle: "italic" }}>
            {entry.employerName}
          </Typography>
        </Typography>
        <Typography sx={{ fontStyle: "italic" }}>
          {entry.description}
        </Typography>
        {entry.diagnosisCodes && (
          <DiagnosisList
            diagnosisCodes={entry.diagnosisCodes}
            diagnoses={diagnoses}
          />
        )}
        {entry.sickLeave && (
          <Typography>
            Sick leave:{" "}
            {`${entry.sickLeave.startDate} - ${entry.sickLeave.endDate}`}
          </Typography>
        )}
        <Typography>Diagnosed by {entry.specialist}</Typography>
      </CardContent>
    </Card>
  );
};

interface HospitalDetailsProps {
  entry: HospitalEntry;
  diagnoses: Diagnosis[];
}

const HospitalDetails = ({ entry, diagnoses }: HospitalDetailsProps) => {
  return (
    <Card variant="outlined" sx={{ my: 1.5 }}>
      <CardContent>
        <Typography>
          {entry.date} <LocalHospitalIcon />
        </Typography>
        <Typography sx={{ fontStyle: "italic" }}>
          {entry.description}
        </Typography>
        {entry.diagnosisCodes && (
          <DiagnosisList
            diagnosisCodes={entry.diagnosisCodes}
            diagnoses={diagnoses}
          />
        )}
        <Typography>
          Discharged {entry.discharge.date}: {entry.discharge.criteria}
        </Typography>
        <Typography>Diagnosed by {entry.specialist}</Typography>
      </CardContent>
    </Card>
  );
};

interface EntryDetailsProps {
  entry: Entry;
  diagnoses: Diagnosis[];
}

const EntryDetails = ({ entry, diagnoses }: EntryDetailsProps) => {
  switch (entry.type) {
    case "HealthCheck":
      return <HealthCheckDetails entry={entry} diagnoses={diagnoses} />;
    case "OccupationalHealthcare":
      return (
        <OccupationalHealthcareDetails entry={entry} diagnoses={diagnoses} />
      );
    case "Hospital":
      return <HospitalDetails entry={entry} diagnoses={diagnoses} />;
    default:
      throw new Error(
        `Unhandled entry type: ${JSON.stringify(entry satisfies never)}`,
      );
  }
};

export default EntryDetails;
