import { z } from "zod";

const DiagnosisSchema = z.object({
  code: z.string(),
  name: z.string(),
  latin: z.string().optional(),
});

export type Diagnosis = z.infer<typeof DiagnosisSchema>;

export const Gender = {
  Male: "male",
  Female: "female",
  Other: "other",
} as const;

export type Gender = (typeof Gender)[keyof typeof Gender];

const BaseEntrySchema = z.object({
  id: z.string(),
  description: z.string(),
  date: z.iso.date(),
  specialist: z.string(),
  diagnosisCodes: z.array(DiagnosisSchema.shape.code).optional(),
});

export type BaseEntry = z.infer<typeof BaseEntrySchema>;

export const HealthCheckRating = {
  Healthy: 0,
  LowRisk: 1,
  HighRisk: 2,
  CriticalRisk: 3,
} as const;

export type HealthCheckRating =
  (typeof HealthCheckRating)[keyof typeof HealthCheckRating];

const HealthCheckEntrySchema = BaseEntrySchema.extend({
  type: z.literal("HealthCheck"),
  healthCheckRating: z.union([
    z.literal(HealthCheckRating.Healthy),
    z.literal(HealthCheckRating.LowRisk),
    z.literal(HealthCheckRating.HighRisk),
    z.literal(HealthCheckRating.CriticalRisk),
  ]),
});

export type HealthCheckEntry = z.infer<typeof HealthCheckEntrySchema>;

const SickLeaveSchema = z.object({
  startDate: z.iso.date(),
  endDate: z.iso.date(),
});

export type SickLeave = z.infer<typeof SickLeaveSchema>;

const OccupationalHealthcareEntrySchema = BaseEntrySchema.extend({
  type: z.literal("OccupationalHealthcare"),
  employerName: z.string(),
  sickLeave: SickLeaveSchema.optional(),
});

export type OccupationalHealthcareEntry = z.infer<
  typeof OccupationalHealthcareEntrySchema
>;

const DischargeSchema = z.object({
  date: z.iso.date(),
  criteria: z.string(),
});

export type Discharge = z.infer<typeof DischargeSchema>;

const HospitalEntrySchema = BaseEntrySchema.extend({
  type: z.literal("Hospital"),
  discharge: DischargeSchema,
});

export type HospitalEntry = z.infer<typeof HospitalEntrySchema>;

export const EntrySchema = z.discriminatedUnion("type", [
  HealthCheckEntrySchema,
  OccupationalHealthcareEntrySchema,
  HospitalEntrySchema,
]);

export type Entry = z.infer<typeof EntrySchema>;

const omitId = { id: true } as const;

export const NewEntrySchema = z.discriminatedUnion("type", [
  HealthCheckEntrySchema.omit(omitId),
  OccupationalHealthcareEntrySchema.omit(omitId),
  HospitalEntrySchema.omit(omitId),
]);

export type NewEntry = z.infer<typeof NewEntrySchema>;

export const NewPatientSchema = z.object({
  name: z.string().nonempty(),
  dateOfBirth: z.iso.date(),
  ssn: z.string().nonempty(),
  gender: z.enum(Gender),
  occupation: z.string().nonempty(),
});

export type NewPatient = z.infer<typeof NewPatientSchema>;

export interface Patient extends NewPatient {
  id: string;
  entries: Entry[];
}

export type NonSensitivePatient = Omit<Patient, "ssn" | "entries">;
