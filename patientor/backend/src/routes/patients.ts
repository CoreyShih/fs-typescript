import express, { type Request, type Response } from "express";
import patientService from "../services/patientService.ts";
import {
  type Patient,
  type NewPatient,
  type NonSensitivePatient,
  type NewEntry,
} from "../types.ts";
import {
  newPatientParser,
  newEntryParser,
  errorMiddleware,
} from "../middleware.ts";

const router = express.Router();

router.get("/", (_req, res: Response<NonSensitivePatient[]>) => {
  const patients = patientService.getNonSensitivePatients();
  res.send(patients);
});

router.get("/:id", (req, res) => {
  const patient = patientService.findById(req.params.id);

  if (patient) {
    res.send(patient);
  } else {
    res.sendStatus(404);
  }
});

router.post(
  "/",
  newPatientParser,
  (req: Request<unknown, unknown, NewPatient>, res: Response<Patient>) => {
    const addedPatient = patientService.addPatient(req.body);
    res.json(addedPatient);
  },
);

router.post(
  "/:id/entries",
  newEntryParser,
  (req: Request<{ id: string }, unknown, NewEntry>, res: Response<Patient>) => {
    const updatedPatient = patientService.addEntry(req.params.id, req.body);

    if (updatedPatient) {
      res.json(updatedPatient);
    } else {
      res.sendStatus(404);
    }
  },
);

router.use(errorMiddleware);

export default router;
