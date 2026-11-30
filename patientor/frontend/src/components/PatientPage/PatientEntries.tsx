import {
  Box,
  Typography,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
} from "@mui/material";

import MedicalInformationIcon from "@mui/icons-material/MedicalInformation";

import { Entry } from "../../types";

interface Props {
  entries: Entry[];
}

const PatientEntries = ({ entries }: Props) => {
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
                  <ListItemIcon>
                    <MedicalInformationIcon />
                  </ListItemIcon>
                  <ListItemText>{code}</ListItemText>
                </ListItem>
              ))}
          </List>
        </Box>
      ))}
    </div>
  );
};

export default PatientEntries;
