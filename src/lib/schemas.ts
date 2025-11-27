import { z } from 'zod'

// Incident Form Schema
export const incidentSchema = z.object({
  address: z
    .string()
    .min(10, 'L\'adresse doit contenir au moins 10 caractères')
    .max(200, 'L\'adresse est trop longue'),
  patientName: z
    .string()
    .min(2, 'Le nom du patient doit contenir au moins 2 caractères')
    .max(100, 'Le nom est trop long'),
  severity: z.enum(['Normal', 'Urgent', 'Critical'], {
    required_error: 'Veuillez sélectionner la gravité',
  }),
  description: z
    .string()
    .min(10, 'La description doit contenir au moins 10 caractères')
    .max(500, 'La description est trop longue'),
  position: z.object({
    lat: z.number(),
    lng: z.number(),
  }),
})

export type IncidentFormData = z.infer<typeof incidentSchema>

// Ambulance Form Schema
export const ambulanceSchema = z.object({
  registration: z
    .string()
    .min(5, 'Le numéro d\'immatriculation doit contenir au moins 5 caractères')
    .max(20, 'Le numéro est trop long')
    .regex(/^[A-Z0-9-]+$/, 'Format invalide (utilisez uniquement A-Z, 0-9, et -)'),
  equipmentType: z.enum(['Ambulance', 'SMUR', 'VSAV'], {
    required_error: 'Veuillez sélectionner le type d\'équipement',
  }),
  crewSize: z
    .number()
    .int('Le nombre de membres d\'équipage doit être un entier')
    .min(1, 'Au moins 1 membre d\'équipage requis')
    .max(10, 'Maximum 10 membres d\'équipage'),
  position: z.object({
    lat: z.number().min(-90).max(90),
    lng: z.number().min(-180).max(180),
  }),
  status: z.enum(['En service', 'Pause', 'Maintenance', 'Hors service']).optional(),
})

export type AmbulanceFormData = z.infer<typeof ambulanceSchema>
