import {
  Dialog,
  DialogTitle,
  DialogContent,
  Divider,
  Alert,
} from "@mui/material";

import { Diagnosis, EntryFormValues } from "../../types";
import AddEntryForm from "./AddEntryForm";

interface Props {
  diagnoses: Diagnosis[];
  modalOpen: boolean;
  onSubmit: (values: EntryFormValues) => void;
  onClose: () => void;
  error?: string;
}

const AddEntryModal = ({
  diagnoses,
  modalOpen,
  onSubmit,
  onClose,
  error,
}: Props) => (
  <Dialog fullWidth={true} open={modalOpen} onClose={() => onClose()}>
    <DialogTitle>New Entry</DialogTitle>
    <Divider />
    <DialogContent>
      {error && <Alert severity="error">{error}</Alert>}
      <AddEntryForm
        diagnoses={diagnoses}
        onSubmit={onSubmit}
        onCancel={onClose}
      />
    </DialogContent>
  </Dialog>
);

export default AddEntryModal;
