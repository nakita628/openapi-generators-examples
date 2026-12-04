import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AppointmentProfileSchema,
  AppointmentSchema,
  AppointmentTemplateSchema,
  BillingLineItemSchema,
  BillingProfileSchema,
  CarePlanSchema,
  CareTeamMemberSchema,
  CashPaymentLogSchema,
  CashPaymentSchema,
  ClaimBillingNotesSchema,
  ClinicalNoteSchema,
  ConsentFormSchema,
  CoverageSchema,
  CustomAppointmentFieldTypeSchema,
  CustomInsurancePlanNameSchema,
  CustomPatientFieldTypeSchema,
  CustomVitalTypeSchema,
  DoctorFeeScheduleSchema,
  DoctorMessageSchema,
  DoctorSchema,
  EOBObjectSchema,
  ImplantableDeviceSchema,
  InsuranceSchema,
  InventoryCategorySchema,
  InventoryVaccineSchema,
  LabOrderDocumentSchema,
  LabOrderSchema,
  LabResultSchema,
  LabTestSchema,
  LabVendorLocationSchema,
  LineItemTransactionSchema,
  OfficeSchema,
  PatientAllergySchema,
  PatientAmendmentSchema,
  PatientCommunicationSchema,
  PatientDrugSchema,
  PatientFlagTypeSchema,
  PatientInterventionSchema,
  PatientLabResultSetSchema,
  PatientMessageSchema,
  PatientPhysicalExamSchema,
  PatientProblemSchema,
  PatientRiskAssessmentSchema,
  PatientSchema,
  PatientVaccineRecordSchema,
  PhoneCallLogSchema,
  PrescriptionMessageSchema,
  ReminderProfileSchema,
  ScannedClinicalDocumentSchema,
  SoapNoteCustomReportSchema,
  SoapNoteLineItemFieldTypeSchema,
  SoapNoteLineItemFieldValueSchema,
  TaskCategorySchema,
  TaskNoteSchema,
  TaskSchema,
  TaskStatusSchema,
  TaskTemplateSchema,
  UserProfileSchema,
  UserProfilesGroupSchema,
} from '../components'

export const getApiAllergies = os
  .route({
    method: 'GET',
    path: '/api/allergies',
    tags: ['Clinical'],
    description: 'Retrieve or search patient allergies',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(PatientAllergySchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAllergies = os
  .route({
    method: 'POST',
    path: '/api/allergies',
    tags: ['Clinical'],
    description: 'Create patient allergy',
    successStatus: 201,
  })
  .input(
    z.object({
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(PatientAllergySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAllergiesId = os
  .route({
    method: 'GET',
    path: '/api/allergies/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing patient allergy',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(PatientAllergySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiAllergiesId = os
  .route({
    method: 'PUT',
    path: '/api/allergies/{id}',
    tags: ['Clinical'],
    description: 'Update an existing patient allergy',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAllergiesId = os
  .route({
    method: 'PATCH',
    path: '/api/allergies/{id}',
    tags: ['Clinical'],
    description: 'Update an existing patient allergy',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAmendments = os
  .route({
    method: 'GET',
    path: '/api/amendments',
    tags: ['Clinical'],
    description:
      'Retrieve or search patient amendments. You can only interact with amendments created by your API application',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(PatientAmendmentSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAmendments = os
  .route({
    method: 'POST',
    path: '/api/amendments',
    tags: ['Clinical'],
    description: "Create patient amendments to a patient's clinical records",
    successStatus: 201,
  })
  .input(
    z.object({
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(PatientAmendmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAmendmentsId = os
  .route({
    method: 'GET',
    path: '/api/amendments/{id}',
    tags: ['Clinical'],
    description:
      'Retrieve an existing patient amendment, you can only interact with amendments created by your API application',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(PatientAmendmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiAmendmentsId = os
  .route({
    method: 'PUT',
    path: '/api/amendments/{id}',
    tags: ['Clinical'],
    description:
      'Update an existing patient amendment, you can only interact with amendments created by your API application',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAmendmentsId = os
  .route({
    method: 'DELETE',
    path: '/api/amendments/{id}',
    tags: ['Clinical'],
    description:
      'Delete an existing patient amendment, you can only interact with amendments created by your API application',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAmendmentsId = os
  .route({
    method: 'PATCH',
    path: '/api/amendments/{id}',
    tags: ['Clinical'],
    description:
      'Update an existing patient amendment, you can only interact with amendments created by your API application',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAppointmentProfiles = os
  .route({
    method: 'GET',
    path: '/api/appointment_profiles',
    tags: ['Clinical'],
    description: "Retrieve or search appointment profiles for a doctor's calendar",
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z
          .array(AppointmentProfileSchema)
          .meta({ description: 'result data' })
          .exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAppointmentProfiles = os
  .route({
    method: 'POST',
    path: '/api/appointment_profiles',
    tags: ['Clinical'],
    description: "Create appointment profiles for a doctor's calendar",
    successStatus: 201,
  })
  .input(
    z.object({
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(AppointmentProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAppointmentProfilesId = os
  .route({
    method: 'GET',
    path: '/api/appointment_profiles/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing appointment profile',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(AppointmentProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiAppointmentProfilesId = os
  .route({
    method: 'PUT',
    path: '/api/appointment_profiles/{id}',
    tags: ['Clinical'],
    description: 'Update an existing appointment profile',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAppointmentProfilesId = os
  .route({
    method: 'DELETE',
    path: '/api/appointment_profiles/{id}',
    tags: ['Clinical'],
    description: 'Delete an existing appointment profile',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAppointmentProfilesId = os
  .route({
    method: 'PATCH',
    path: '/api/appointment_profiles/{id}',
    tags: ['Clinical'],
    description: 'Update an existing appointment profile',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAppointmentTemplates = os
  .route({
    method: 'GET',
    path: '/api/appointment_templates',
    tags: ['Clinical'],
    description: "Retrieve or search appointment templates for a doctor's calendar",
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      profile: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      office: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z
          .array(AppointmentTemplateSchema)
          .meta({ description: 'result data' })
          .exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAppointmentTemplates = os
  .route({
    method: 'POST',
    path: '/api/appointment_templates',
    tags: ['Clinical'],
    description: "Create appointment templates for a doctor's calendar",
    successStatus: 201,
  })
  .input(
    z.object({
      profile: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      office: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(AppointmentTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAppointmentTemplatesId = os
  .route({
    method: 'GET',
    path: '/api/appointment_templates/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing appointment template',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      profile: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      office: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(AppointmentTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiAppointmentTemplatesId = os
  .route({
    method: 'PUT',
    path: '/api/appointment_templates/{id}',
    tags: ['Clinical'],
    description: 'Update an existing appointment template',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      profile: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      office: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAppointmentTemplatesId = os
  .route({
    method: 'DELETE',
    path: '/api/appointment_templates/{id}',
    tags: ['Clinical'],
    description: 'Delete an existing appointment template',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      profile: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      office: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAppointmentTemplatesId = os
  .route({
    method: 'PATCH',
    path: '/api/appointment_templates/{id}',
    tags: ['Clinical'],
    description: 'Update an existing appointment template',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      profile: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      office: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAppointments = os
  .route({
    method: 'GET',
    path: '/api/appointments',
    tags: ['Clinical'],
    description:
      'Retrieve or search appointment or breaks.\n<b>Note:</b> Either `since`, `date` or `date_range` parameter must be specified.\n            ',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      status: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      office: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      date_range: z.string().meta({ description: '' }).exactOptional(),
      date: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(AppointmentSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiAppointments = os
  .route({
    method: 'POST',
    path: '/api/appointments',
    tags: ['Clinical'],
    description: "Create a new appointment or break on doctor's calendar",
    successStatus: 201,
  })
  .input(
    z.object({
      status: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      office: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      date_range: z.string().meta({ description: '' }).exactOptional(),
      date: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(AppointmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiAppointmentsId = os
  .route({
    method: 'GET',
    path: '/api/appointments/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing appointment or break',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      status: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      office: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      date_range: z.string().meta({ description: '' }).exactOptional(),
      date: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(AppointmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiAppointmentsId = os
  .route({
    method: 'PUT',
    path: '/api/appointments/{id}',
    tags: ['Clinical'],
    description: 'Update an existing appointment or break',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      status: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      office: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      date_range: z.string().meta({ description: '' }).exactOptional(),
      date: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiAppointmentsId = os
  .route({
    method: 'DELETE',
    path: '/api/appointments/{id}',
    tags: ['Clinical'],
    description: 'Delete an existing appointment or break',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      status: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      office: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      date_range: z.string().meta({ description: '' }).exactOptional(),
      date: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiAppointmentsId = os
  .route({
    method: 'PATCH',
    path: '/api/appointments/{id}',
    tags: ['Clinical'],
    description: 'Update an existing appointment or break',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      status: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      office: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      date_range: z.string().meta({ description: '' }).exactOptional(),
      date: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBillingProfiles = os
  .route({
    method: 'GET',
    path: '/api/billing_profiles',
    tags: ['Billing'],
    description: 'Retrieve or search billing profiles',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(BillingProfileSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiBillingProfilesId = os
  .route({
    method: 'GET',
    path: '/api/billing_profiles/{id}',
    tags: ['Billing'],
    description: 'Retrieve an existing billing profiles',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(BillingProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCarePlans = os
  .route({
    method: 'GET',
    path: '/api/care_plans',
    tags: ['Clinical'],
    description: 'Retrieve or search care plans',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      plan_type: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(CarePlanSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCarePlansId = os
  .route({
    method: 'GET',
    path: '/api/care_plans/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing care plan',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      plan_type: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(CarePlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCareTeamMembers = os
  .route({ method: 'GET', path: '/api/care_team_members', tags: ['Clinical'] })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(CareTeamMemberSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCareTeamMembersId = os
  .route({ method: 'GET', path: '/api/care_team_members/{id}', tags: ['Clinical'] })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(CareTeamMemberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClaimBillingNotes = os
  .route({
    method: 'GET',
    path: '/api/claim_billing_notes',
    tags: ['Clinical'],
    description: 'Retrieve or search billing notes',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(ClaimBillingNotesSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiClaimBillingNotes = os
  .route({
    method: 'POST',
    path: '/api/claim_billing_notes',
    tags: ['Clinical'],
    description: 'Create a new billing note',
    successStatus: 201,
  })
  .input(
    z.object({
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(ClaimBillingNotesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClaimBillingNotesId = os
  .route({
    method: 'GET',
    path: '/api/claim_billing_notes/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing billing note',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(ClaimBillingNotesSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClinicalNoteFieldTypes = os
  .route({
    method: 'GET',
    path: '/api/clinical_note_field_types',
    tags: ['Clinical'],
    description: 'Retrieve or search clinical note field types',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      clinical_note_template: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z
          .array(SoapNoteLineItemFieldTypeSchema)
          .meta({ description: 'result data' })
          .exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClinicalNoteFieldTypesId = os
  .route({
    method: 'GET',
    path: '/api/clinical_note_field_types/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing clinial note field type',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      clinical_note_template: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(SoapNoteLineItemFieldTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClinicalNoteFieldValues = os
  .route({
    method: 'GET',
    path: '/api/clinical_note_field_values',
    tags: ['Clinical'],
    description: 'Retrieve or search clinical note field values',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      clinical_note_field: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      clinical_note_template: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z
          .array(SoapNoteLineItemFieldValueSchema)
          .meta({ description: 'result data' })
          .exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiClinicalNoteFieldValues = os
  .route({
    method: 'POST',
    path: '/api/clinical_note_field_values',
    tags: ['Clinical'],
    description: 'Create clinical note field value',
    successStatus: 201,
  })
  .input(
    z.object({
      clinical_note_field: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      clinical_note_template: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(SoapNoteLineItemFieldValueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClinicalNoteFieldValuesId = os
  .route({
    method: 'GET',
    path: '/api/clinical_note_field_values/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing clinical note field value',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      clinical_note_field: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      clinical_note_template: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(SoapNoteLineItemFieldValueSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiClinicalNoteFieldValuesId = os
  .route({
    method: 'PUT',
    path: '/api/clinical_note_field_values/{id}',
    tags: ['Clinical'],
    description: 'Update an existing clinical note field value',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      clinical_note_field: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      clinical_note_template: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiClinicalNoteFieldValuesId = os
  .route({
    method: 'PATCH',
    path: '/api/clinical_note_field_values/{id}',
    tags: ['Clinical'],
    description: 'Update an existing clinical note field value',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      clinical_note_field: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      clinical_note_template: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClinicalNoteTemplates = os
  .route({
    method: 'GET',
    path: '/api/clinical_note_templates',
    tags: ['Clinical'],
    description: 'Retrieve or search clinical note templates',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z
          .array(SoapNoteCustomReportSchema)
          .meta({ description: 'result data' })
          .exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClinicalNoteTemplatesId = os
  .route({
    method: 'GET',
    path: '/api/clinical_note_templates/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing clinical note tempalte',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(SoapNoteCustomReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClinicalNotes = os
  .route({ method: 'GET', path: '/api/clinical_notes', tags: ['Clinical'] })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      office: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      date_range: z.string().meta({ description: '' }).exactOptional(),
      date: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(ClinicalNoteSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClinicalNotesId = os
  .route({ method: 'GET', path: '/api/clinical_notes/{id}', tags: ['Clinical'] })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      office: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      date_range: z.string().meta({ description: '' }).exactOptional(),
      date: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(ClinicalNoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCommLogs = os
  .route({
    method: 'GET',
    path: '/api/comm_logs',
    tags: ['Billing'],
    description: 'Retrieve or search communicatioin (phone call) logs',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(PhoneCallLogSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCommLogs = os
  .route({
    method: 'POST',
    path: '/api/comm_logs',
    tags: ['Billing'],
    description: 'Create communication (phone call) logs',
    successStatus: 201,
  })
  .input(
    z.object({
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(PhoneCallLogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCommLogsId = os
  .route({
    method: 'GET',
    path: '/api/comm_logs/{id}',
    tags: ['Billing'],
    description: 'Retrieve an existing communication (phone call) logs',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(PhoneCallLogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCommLogsId = os
  .route({
    method: 'PUT',
    path: '/api/comm_logs/{id}',
    tags: ['Billing'],
    description: 'Update an existing communication (phone call) logs',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiCommLogsId = os
  .route({
    method: 'PATCH',
    path: '/api/comm_logs/{id}',
    tags: ['Billing'],
    description: 'Update an existing communication (phone call) logs',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiConsentForms = os
  .route({
    method: 'GET',
    path: '/api/consent_forms',
    tags: ['Clinical'],
    description: 'Retrieve or search patient consent forms',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(ConsentFormSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiConsentForms = os
  .route({
    method: 'POST',
    path: '/api/consent_forms',
    tags: ['Clinical'],
    description: 'Create a patient consent form',
    successStatus: 201,
  })
  .input(
    z.object({
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(ConsentFormSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiConsentFormsId = os
  .route({
    method: 'GET',
    path: '/api/consent_forms/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing patient consent form',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(ConsentFormSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiConsentFormsId = os
  .route({
    method: 'PUT',
    path: '/api/consent_forms/{id}',
    tags: ['Clinical'],
    description: 'Update an existing patient consent form',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiConsentFormsId = os
  .route({
    method: 'PATCH',
    path: '/api/consent_forms/{id}',
    tags: ['Clinical'],
    description: 'Update an existing patient consent form',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiConsentFormsIdApplyToAppointment = os
  .route({
    method: 'POST',
    path: '/api/consent_forms/{id}/apply_to_appointment',
    tags: ['Clinical'],
    description: 'Assign (apply) a consent form to appointment',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiConsentFormsIdUnapplyFromAppointment = os
  .route({
    method: 'POST',
    path: '/api/consent_forms/{id}/unapply_from_appointment',
    tags: ['Clinical'],
    description: 'Unassign (unapply) a consent form from appointment',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCustomAppointmentFields = os
  .route({
    method: 'GET',
    path: '/api/custom_appointment_fields',
    tags: ['Clinical'],
    description: 'Retrieve or search custom appointment fields',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z
          .array(CustomAppointmentFieldTypeSchema)
          .meta({ description: 'result data' })
          .exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCustomAppointmentFields = os
  .route({
    method: 'POST',
    path: '/api/custom_appointment_fields',
    tags: ['Clinical'],
    description: 'Create custom appointment fields',
    successStatus: 201,
  })
  .input(
    z.object({
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(CustomAppointmentFieldTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCustomAppointmentFieldsId = os
  .route({
    method: 'GET',
    path: '/api/custom_appointment_fields/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing custom appointment field',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(CustomAppointmentFieldTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCustomAppointmentFieldsId = os
  .route({
    method: 'PUT',
    path: '/api/custom_appointment_fields/{id}',
    tags: ['Clinical'],
    description: 'Update an existing custom appointment field',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiCustomAppointmentFieldsId = os
  .route({
    method: 'PATCH',
    path: '/api/custom_appointment_fields/{id}',
    tags: ['Clinical'],
    description: 'Update an existing custom appointment field',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCustomDemographics = os
  .route({
    method: 'GET',
    path: '/api/custom_demographics',
    tags: ['Clinical'],
    description: 'Retrieve or search custom demographics fields',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z
          .array(CustomPatientFieldTypeSchema)
          .meta({ description: 'result data' })
          .exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiCustomDemographics = os
  .route({
    method: 'POST',
    path: '/api/custom_demographics',
    tags: ['Clinical'],
    description: 'Create custom demographics fields',
    successStatus: 201,
  })
  .input(
    z.object({
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(CustomPatientFieldTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCustomDemographicsId = os
  .route({
    method: 'GET',
    path: '/api/custom_demographics/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing custom demographics field',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(CustomPatientFieldTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiCustomDemographicsId = os
  .route({
    method: 'PUT',
    path: '/api/custom_demographics/{id}',
    tags: ['Clinical'],
    description: 'Update an existing custom demographics field',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiCustomDemographicsId = os
  .route({
    method: 'PATCH',
    path: '/api/custom_demographics/{id}',
    tags: ['Clinical'],
    description: 'Update an existing custom demographics field',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCustomInsurancePlanNames = os
  .route({
    method: 'GET',
    path: '/api/custom_insurance_plan_names',
    tags: ['Billing'],
    description: 'Retrieve or search custom insurance plan names',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      name: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z
          .array(CustomInsurancePlanNameSchema)
          .meta({ description: 'result data' })
          .exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCustomInsurancePlanNamesId = os
  .route({
    method: 'GET',
    path: '/api/custom_insurance_plan_names/{id}',
    tags: ['Billing'],
    description: 'Retrieve an existing custom insurance plan name',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
      user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      name: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(CustomInsurancePlanNameSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCustomVitals = os
  .route({
    method: 'GET',
    path: '/api/custom_vitals',
    tags: ['Clinical'],
    description: 'Retrieve or search custom vital types',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(CustomVitalTypeSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCustomVitalsId = os
  .route({
    method: 'GET',
    path: '/api/custom_vitals/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing custom vital type',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(CustomVitalTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDoctors = os
  .route({
    method: 'GET',
    path: '/api/doctors',
    tags: ['Administrative'],
    description: 'Retrieve or search doctors within practice group',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(DoctorSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDoctorsId = os
  .route({
    method: 'GET',
    path: '/api/doctors/{id}',
    tags: ['Administrative'],
    description: 'Retrieve an existing dcotor',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(DoctorSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDocuments = os
  .route({
    method: 'GET',
    path: '/api/documents',
    tags: ['Clinical'],
    description: 'Retrieve or search documents',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z
          .array(ScannedClinicalDocumentSchema)
          .meta({ description: 'result data' })
          .exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiDocuments = os
  .route({
    method: 'POST',
    path: '/api/documents',
    tags: ['Clinical'],
    description: 'Create documents',
    successStatus: 201,
  })
  .input(
    z.object({
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(ScannedClinicalDocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiDocumentsId = os
  .route({
    method: 'GET',
    path: '/api/documents/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing appointment template',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(ScannedClinicalDocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiDocumentsId = os
  .route({
    method: 'PUT',
    path: '/api/documents/{id}',
    tags: ['Clinical'],
    description: 'Update an existing appointment template',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiDocumentsId = os
  .route({
    method: 'DELETE',
    path: '/api/documents/{id}',
    tags: ['Clinical'],
    description: 'Delete an existing appointment template',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiDocumentsId = os
  .route({
    method: 'PATCH',
    path: '/api/documents/{id}',
    tags: ['Clinical'],
    description: 'Update an existing appointment template',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEligibilityChecks = os
  .route({
    method: 'GET',
    path: '/api/eligibility_checks',
    tags: ['Billing'],
    description: 'Retrieve or search past eligibility checks for patient',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      appointment_date: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      query_date_range: z.string().meta({ description: '' }).exactOptional(),
      appointment_date_range: z.string().meta({ description: '' }).exactOptional(),
      query_date: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(CoverageSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEligibilityChecksId = os
  .route({
    method: 'GET',
    path: '/api/eligibility_checks/{id}',
    tags: ['Billing'],
    description: 'Retrieve an existing past eligibility check',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      appointment_date: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      query_date_range: z.string().meta({ description: '' }).exactOptional(),
      appointment_date_range: z.string().meta({ description: '' }).exactOptional(),
      query_date: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(CoverageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEobs = os
  .route({
    method: 'GET',
    path: '/api/eobs',
    tags: ['Clinical'],
    description: 'Retrieve or search EOB objects',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(EOBObjectSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiEobs = os
  .route({
    method: 'POST',
    path: '/api/eobs',
    tags: ['Clinical'],
    description: 'Create EOB object',
    successStatus: 201,
  })
  .input(
    z.object({
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(EOBObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiEobsId = os
  .route({
    method: 'GET',
    path: '/api/eobs/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing EOB object',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(EOBObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFeeSchedules = os
  .route({ method: 'GET', path: '/api/fee_schedules', tags: ['Clinical'] })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      code: z.string().meta({ description: '' }).exactOptional(),
      code_type: z.string().meta({ description: '' }).exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      payer_id: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(DoctorFeeScheduleSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFeeSchedulesId = os
  .route({ method: 'GET', path: '/api/fee_schedules/{id}', tags: ['Clinical'] })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      code: z.string().meta({ description: '' }).exactOptional(),
      code_type: z.string().meta({ description: '' }).exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      payer_id: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(DoctorFeeScheduleSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiImplantableDevices = os
  .route({
    method: 'GET',
    path: '/api/implantable_devices',
    tags: ['Clinical'],
    description: 'Retrieve or search implantable devices',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      mu_date: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      mu_date_range: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(ImplantableDeviceSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiImplantableDevicesId = os
  .route({
    method: 'GET',
    path: '/api/implantable_devices/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing implantable device',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      mu_date: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      mu_date_range: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(ImplantableDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiInsurances = os
  .route({ method: 'GET', path: '/api/insurances', tags: ['Clinical'] })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      payer_type: z.string().meta({ description: '' }),
      term: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(InsuranceSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiInsurancesId = os
  .route({ method: 'GET', path: '/api/insurances/{id}', tags: ['Clinical'] })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      payer_type: z.string().meta({ description: '' }),
      term: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(InsuranceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiInventoryCategories = os
  .route({
    method: 'GET',
    path: '/api/inventory_categories',
    tags: ['PracticeManagement'],
    description: 'Retrieve or search inventory categories',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(InventoryCategorySchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiInventoryCategoriesId = os
  .route({
    method: 'GET',
    path: '/api/inventory_categories/{id}',
    tags: ['PracticeManagement'],
    description: 'Retrieve an existing inventory category',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(InventoryCategorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiInventoryVaccines = os
  .route({
    method: 'GET',
    path: '/api/inventory_vaccines',
    tags: ['PracticeManagement'],
    description: 'Retrieve or search vaccine inventories',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      status: z.string().meta({ description: '' }).exactOptional(),
      cvx_code: z.string().meta({ description: '' }).exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(InventoryVaccineSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiInventoryVaccines = os
  .route({
    method: 'POST',
    path: '/api/inventory_vaccines',
    tags: ['PracticeManagement'],
    description: 'Create vaccine inventory',
    successStatus: 201,
  })
  .input(
    z.object({
      status: z.string().meta({ description: '' }).exactOptional(),
      cvx_code: z.string().meta({ description: '' }).exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(InventoryVaccineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiInventoryVaccinesId = os
  .route({
    method: 'GET',
    path: '/api/inventory_vaccines/{id}',
    tags: ['PracticeManagement'],
    description: 'Retrieve an existing vaccine inventory',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      status: z.string().meta({ description: '' }).exactOptional(),
      cvx_code: z.string().meta({ description: '' }).exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(InventoryVaccineSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLabDocuments = os
  .route({
    method: 'GET',
    path: '/api/lab_documents',
    tags: ['Clinical'],
    description: 'Retrieve or search lab order documents',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(LabOrderDocumentSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLabDocuments = os
  .route({
    method: 'POST',
    path: '/api/lab_documents',
    tags: ['Clinical'],
    description:
      'Create lab order documents. An example lab workflow is as following:\n\n- When you get orders, submit them via `/api/lab_orders`, such that doctors can see them in drchrono.\n\n- When results come in, submit the result document PDF via `/api/lab_documents` and submit the results data via `/api/lab_results`\n\n- Update `/api/lab_orders` status\n',
    successStatus: 201,
  })
  .input(
    z.object({
      since: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(LabOrderDocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLabDocumentsId = os
  .route({
    method: 'GET',
    path: '/api/lab_documents/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing lab order document',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(LabOrderDocumentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiLabDocumentsId = os
  .route({
    method: 'PUT',
    path: '/api/lab_documents/{id}',
    tags: ['Clinical'],
    description: 'Update an existing lab order document',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiLabDocumentsId = os
  .route({
    method: 'DELETE',
    path: '/api/lab_documents/{id}',
    tags: ['Clinical'],
    description: 'Delete an existing lab order document',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiLabDocumentsId = os
  .route({
    method: 'PATCH',
    path: '/api/lab_documents/{id}',
    tags: ['Clinical'],
    description: 'Update an existing lab order document',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLabOrders = os
  .route({
    method: 'GET',
    path: '/api/lab_orders',
    tags: ['Clinical'],
    description: 'Retrieve or search lab orders',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(LabOrderSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLabOrders = os
  .route({
    method: 'POST',
    path: '/api/lab_orders',
    tags: ['Clinical'],
    description:
      'Create lab orders. An example lab workflow is as following:\n\n- When you get orders, submit them via `/api/lab_orders`, such that doctors can see them in drchrono.\n\n- When results come in, submit the result document PDF via `/api/lab_documents` and submit the results data via `/api/lab_results`\n\n- Update `/api/lab_orders` status\n',
    successStatus: 201,
  })
  .input(
    z.object({
      since: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(LabOrderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLabOrdersId = os
  .route({
    method: 'GET',
    path: '/api/lab_orders/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing lab order',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(LabOrderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiLabOrdersId = os
  .route({
    method: 'PUT',
    path: '/api/lab_orders/{id}',
    tags: ['Clinical'],
    description: 'Update an existing lab order',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiLabOrdersId = os
  .route({
    method: 'DELETE',
    path: '/api/lab_orders/{id}',
    tags: ['Clinical'],
    description: 'Delete an existing lab order',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiLabOrdersId = os
  .route({
    method: 'PATCH',
    path: '/api/lab_orders/{id}',
    tags: ['Clinical'],
    description: 'Update an existing lab order',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLabOrdersSummary = os
  .route({ method: 'GET', path: '/api/lab_orders_summary', tags: ['Clinical'] })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(LabOrderSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLabOrdersSummaryId = os
  .route({ method: 'GET', path: '/api/lab_orders_summary/{id}', tags: ['Clinical'] })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(LabOrderSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLabResults = os
  .route({
    method: 'GET',
    path: '/api/lab_results',
    tags: ['Clinical'],
    description: 'Retrieve or search lab results',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      order: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(LabResultSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLabResults = os
  .route({
    method: 'POST',
    path: '/api/lab_results',
    tags: ['Clinical'],
    description:
      'Create lab results. An example lab workflow is as following:\n\n- When you get orders, submit them via `/api/lab_orders`, such that doctors can see them in drchrono.\n\n- When results come in, submit the result document PDF via `/api/lab_documents` and submit the results data via `/api/lab_results`\n\n- Update `/api/lab_orders` status\n',
    successStatus: 201,
  })
  .input(
    z.object({
      order: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(LabResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLabResultsId = os
  .route({
    method: 'GET',
    path: '/api/lab_results/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing lab result',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      order: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(LabResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiLabResultsId = os
  .route({
    method: 'PUT',
    path: '/api/lab_results/{id}',
    tags: ['Clinical'],
    description: 'Update an existing lab result',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      order: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiLabResultsId = os
  .route({
    method: 'DELETE',
    path: '/api/lab_results/{id}',
    tags: ['Clinical'],
    description: 'Delete an existing lab result',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      order: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiLabResultsId = os
  .route({
    method: 'PATCH',
    path: '/api/lab_results/{id}',
    tags: ['Clinical'],
    description: 'Update an existing lab result',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      order: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLabTests = os
  .route({
    method: 'GET',
    path: '/api/lab_tests',
    tags: ['Clinical'],
    description: 'Retrieve or search lab tests',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      order: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(LabTestSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLabTests = os
  .route({
    method: 'POST',
    path: '/api/lab_tests',
    tags: ['Clinical'],
    description:
      'Create lab tests. An example lab workflow is as following:\n\n- When you get orders, submit them via `/api/lab_orders`, such that doctors can see them in drchrono.\n\n- When results come in, submit the result document PDF via `/api/lab_documents` and submit the results data via `/api/lab_results`\n\n- Update `/api/lab_orders` status\n',
    successStatus: 201,
  })
  .input(
    z.object({
      order: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(LabTestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLabTestsId = os
  .route({
    method: 'GET',
    path: '/api/lab_tests/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing lab test',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      order: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(LabTestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiLabTestsId = os
  .route({
    method: 'PUT',
    path: '/api/lab_tests/{id}',
    tags: ['Clinical'],
    description: 'Update an existing lab test',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      order: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiLabTestsId = os
  .route({
    method: 'DELETE',
    path: '/api/lab_tests/{id}',
    tags: ['Clinical'],
    description: 'Delete an existing lab test',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      order: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiLabTestsId = os
  .route({
    method: 'PATCH',
    path: '/api/lab_tests/{id}',
    tags: ['Clinical'],
    description: 'Update an existing lab test',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      order: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLineItems = os
  .route({
    method: 'GET',
    path: '/api/line_items',
    tags: ['Billing'],
    description: 'Retrieve or search billing line items',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      posted_date: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      office: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      service_date: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(BillingLineItemSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiLineItems = os
  .route({
    method: 'POST',
    path: '/api/line_items',
    tags: ['Billing'],
    description: 'Create billing line item for appointments',
    successStatus: 201,
  })
  .input(
    z.object({
      posted_date: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      office: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      service_date: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(BillingLineItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLineItemsId = os
  .route({
    method: 'GET',
    path: '/api/line_items/{id}',
    tags: ['Billing'],
    description: 'Retrieve an existing billing line item',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      posted_date: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      office: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      service_date: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(BillingLineItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiLineItemsId = os
  .route({ method: 'PUT', path: '/api/line_items/{id}', tags: ['Billing'], successStatus: 204 })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      posted_date: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      office: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      service_date: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiLineItemsId = os
  .route({ method: 'DELETE', path: '/api/line_items/{id}', tags: ['Billing'], successStatus: 204 })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      posted_date: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      office: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      service_date: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiLineItemsId = os
  .route({ method: 'PATCH', path: '/api/line_items/{id}', tags: ['Billing'], successStatus: 204 })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      posted_date: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      office: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      service_date: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMedications = os
  .route({
    method: 'GET',
    path: '/api/medications',
    tags: ['Clinical'],
    description: 'Retrieve or search patient medications',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(PatientDrugSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiMedications = os
  .route({
    method: 'POST',
    path: '/api/medications',
    tags: ['Clinical'],
    description: 'Create patient medications',
    successStatus: 201,
  })
  .input(
    z.object({
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(PatientDrugSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMedicationsId = os
  .route({
    method: 'GET',
    path: '/api/medications/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing patient medications',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(PatientDrugSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiMedicationsId = os
  .route({
    method: 'PUT',
    path: '/api/medications/{id}',
    tags: ['Clinical'],
    description: 'Update an existing patient medications',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiMedicationsId = os
  .route({
    method: 'PATCH',
    path: '/api/medications/{id}',
    tags: ['Clinical'],
    description: 'Update an existing patient medications',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiMedicationsIdAppendToPharmacyNote = os
  .route({
    method: 'PATCH',
    path: '/api/medications/{id}/append_to_pharmacy_note',
    tags: ['Clinical'],
    description:
      'Append a message to the "pharmacy_note" section of the prescription, in a new paragraph',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMessages = os
  .route({
    method: 'GET',
    path: '/api/messages',
    tags: ['PracticeManagement'],
    description: "Retrieve or search messages in doctor's message center",
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      responsible_user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      updated_since: z.string().meta({ description: '' }).exactOptional(),
      received_since: z.string().meta({ description: '' }).exactOptional(),
      owner: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      type: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(DoctorMessageSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiMessages = os
  .route({
    method: 'POST',
    path: '/api/messages',
    tags: ['PracticeManagement'],
    description: "Create messages in doctor's message center",
    successStatus: 201,
  })
  .input(
    z.object({
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      responsible_user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      updated_since: z.string().meta({ description: '' }).exactOptional(),
      received_since: z.string().meta({ description: '' }).exactOptional(),
      owner: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      type: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(DoctorMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiMessagesId = os
  .route({
    method: 'GET',
    path: '/api/messages/{id}',
    tags: ['PracticeManagement'],
    description: "Retrieve an existing message in doctor's message center",
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      responsible_user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      updated_since: z.string().meta({ description: '' }).exactOptional(),
      received_since: z.string().meta({ description: '' }).exactOptional(),
      owner: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      type: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(DoctorMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiMessagesId = os
  .route({
    method: 'PUT',
    path: '/api/messages/{id}',
    tags: ['PracticeManagement'],
    description: "Update an existing message in doctor's message center",
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      responsible_user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      updated_since: z.string().meta({ description: '' }).exactOptional(),
      received_since: z.string().meta({ description: '' }).exactOptional(),
      owner: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      type: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiMessagesId = os
  .route({
    method: 'DELETE',
    path: '/api/messages/{id}',
    tags: ['PracticeManagement'],
    description: "Delete an existing message in doctor's message center",
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      responsible_user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      updated_since: z.string().meta({ description: '' }).exactOptional(),
      received_since: z.string().meta({ description: '' }).exactOptional(),
      owner: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      type: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiMessagesId = os
  .route({
    method: 'PATCH',
    path: '/api/messages/{id}',
    tags: ['PracticeManagement'],
    description: "Update an existing message in doctor's message center",
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      responsible_user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      updated_since: z.string().meta({ description: '' }).exactOptional(),
      received_since: z.string().meta({ description: '' }).exactOptional(),
      owner: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      type: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOffices = os
  .route({
    method: 'GET',
    path: '/api/offices',
    tags: ['PracticeManagement'],
    description: 'Retrieve or search offices',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(OfficeSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiOfficesId = os
  .route({
    method: 'GET',
    path: '/api/offices/{id}',
    tags: ['PracticeManagement'],
    description: 'Retrieve an existing office',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(OfficeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiOfficesId = os
  .route({
    method: 'PUT',
    path: '/api/offices/{id}',
    tags: ['PracticeManagement'],
    description: 'Update an existing office',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiOfficesId = os
  .route({
    method: 'PATCH',
    path: '/api/offices/{id}',
    tags: ['PracticeManagement'],
    description: 'Update an existing office',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiOfficesIdAddExamRoom = os
  .route({
    method: 'POST',
    path: '/api/offices/{id}/add_exam_room',
    tags: ['PracticeManagement'],
    description: 'Add an exam room to the office',
    successStatus: 201,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(OfficeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientCommunications = os
  .route({
    method: 'GET',
    path: '/api/patient_communications',
    tags: ['Clinical'],
    description: 'Retrieve or search patient communications for CQM',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z
          .array(PatientCommunicationSchema)
          .meta({ description: 'result data' })
          .exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPatientCommunications = os
  .route({
    method: 'POST',
    path: '/api/patient_communications',
    tags: ['Clinical'],
    description: 'Create patient communication for CQM',
    successStatus: 201,
  })
  .input(
    z.object({
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(PatientCommunicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientCommunicationsId = os
  .route({
    method: 'GET',
    path: '/api/patient_communications/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing patient communication for CQM',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(PatientCommunicationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPatientCommunicationsId = os
  .route({
    method: 'PUT',
    path: '/api/patient_communications/{id}',
    tags: ['Clinical'],
    description: 'Update an existing patient communication for CQM',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiPatientCommunicationsId = os
  .route({
    method: 'PATCH',
    path: '/api/patient_communications/{id}',
    tags: ['Clinical'],
    description: 'Update an existing patient communication for CQM',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientFlagTypes = os
  .route({
    method: 'GET',
    path: '/api/patient_flag_types',
    tags: ['Clinical'],
    description: 'Retrieve or search patient flag types',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(PatientFlagTypeSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPatientFlagTypes = os
  .route({
    method: 'POST',
    path: '/api/patient_flag_types',
    tags: ['Clinical'],
    description: 'Create patient flag types',
    successStatus: 201,
  })
  .input(
    z.object({
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(PatientFlagTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientFlagTypesId = os
  .route({
    method: 'GET',
    path: '/api/patient_flag_types/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing patient flag type',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(PatientFlagTypeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPatientFlagTypesId = os
  .route({
    method: 'PUT',
    path: '/api/patient_flag_types/{id}',
    tags: ['Clinical'],
    description: 'Update an existing patient flag type',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiPatientFlagTypesId = os
  .route({
    method: 'PATCH',
    path: '/api/patient_flag_types/{id}',
    tags: ['Clinical'],
    description: 'Update an existing patient flag type',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientInterventions = os
  .route({
    method: 'GET',
    path: '/api/patient_interventions',
    tags: ['Clinical'],
    description: 'Retrieve or search patient interventions for CQM',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z
          .array(PatientInterventionSchema)
          .meta({ description: 'result data' })
          .exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPatientInterventions = os
  .route({
    method: 'POST',
    path: '/api/patient_interventions',
    tags: ['Clinical'],
    description: 'Create patient intervention for CQM',
    successStatus: 201,
  })
  .input(
    z.object({
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(PatientInterventionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientInterventionsId = os
  .route({
    method: 'GET',
    path: '/api/patient_interventions/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing patient intervention for CQM',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(PatientInterventionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPatientInterventionsId = os
  .route({
    method: 'PUT',
    path: '/api/patient_interventions/{id}',
    tags: ['Clinical'],
    description: 'Update an existing patient intervention for CQM',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiPatientInterventionsId = os
  .route({
    method: 'PATCH',
    path: '/api/patient_interventions/{id}',
    tags: ['Clinical'],
    description: 'Update an existing patient intervention for CQM',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientLabResults = os
  .route({ method: 'GET', path: '/api/patient_lab_results', tags: ['Clinical'] })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      ordering_doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z
          .array(PatientLabResultSetSchema)
          .meta({ description: 'result data' })
          .exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPatientLabResults = os
  .route({
    method: 'POST',
    path: '/api/patient_lab_results',
    tags: ['Clinical'],
    successStatus: 201,
  })
  .input(
    z.object({
      ordering_doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(PatientLabResultSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientLabResultsId = os
  .route({ method: 'GET', path: '/api/patient_lab_results/{id}', tags: ['Clinical'] })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      ordering_doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(PatientLabResultSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPatientLabResultsId = os
  .route({
    method: 'PUT',
    path: '/api/patient_lab_results/{id}',
    tags: ['Clinical'],
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      ordering_doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPatientLabResultsId = os
  .route({
    method: 'DELETE',
    path: '/api/patient_lab_results/{id}',
    tags: ['Clinical'],
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      ordering_doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiPatientLabResultsId = os
  .route({
    method: 'PATCH',
    path: '/api/patient_lab_results/{id}',
    tags: ['Clinical'],
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      ordering_doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientMessages = os
  .route({ method: 'GET', path: '/api/patient_messages', tags: ['Clinical'] })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(PatientMessageSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPatientMessages = os
  .route({ method: 'POST', path: '/api/patient_messages', tags: ['Clinical'], successStatus: 201 })
  .input(
    z.object({
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(PatientMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientMessagesId = os
  .route({ method: 'GET', path: '/api/patient_messages/{id}', tags: ['Clinical'] })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(PatientMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPatientMessagesId = os
  .route({
    method: 'PUT',
    path: '/api/patient_messages/{id}',
    tags: ['Clinical'],
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiPatientMessagesId = os
  .route({
    method: 'PATCH',
    path: '/api/patient_messages/{id}',
    tags: ['Clinical'],
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientPaymentLog = os
  .route({
    method: 'GET',
    path: '/api/patient_payment_log',
    tags: ['Billing'],
    description: 'Retrieve or search patient payment logs',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      office: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(CashPaymentLogSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientPaymentLogId = os
  .route({
    method: 'GET',
    path: '/api/patient_payment_log/{id}',
    tags: ['Billing'],
    description: 'Retrieve an existing patient payment log',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
      office: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(CashPaymentLogSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientPayments = os
  .route({
    method: 'GET',
    path: '/api/patient_payments',
    tags: ['Billing'],
    description: 'Retrieve or search patient payments',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(CashPaymentSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPatientPayments = os
  .route({
    method: 'POST',
    path: '/api/patient_payments',
    tags: ['Billing'],
    description: 'Create patient payment',
    successStatus: 201,
  })
  .input(
    z.object({
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(CashPaymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientPaymentsId = os
  .route({
    method: 'GET',
    path: '/api/patient_payments/{id}',
    tags: ['Billing'],
    description: 'Retrieve an existing patient payment',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(CashPaymentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientPhysicalExams = os
  .route({
    method: 'GET',
    path: '/api/patient_physical_exams',
    tags: ['Clinical'],
    description: 'Retrieve or search patient physical exams for CQM',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z
          .array(PatientPhysicalExamSchema)
          .meta({ description: 'result data' })
          .exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPatientPhysicalExams = os
  .route({
    method: 'POST',
    path: '/api/patient_physical_exams',
    tags: ['Clinical'],
    description: 'Create patient physical exam for CQM',
    successStatus: 201,
  })
  .input(
    z.object({
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(PatientPhysicalExamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientPhysicalExamsId = os
  .route({
    method: 'GET',
    path: '/api/patient_physical_exams/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing patient physical exam for CQM',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(PatientPhysicalExamSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPatientPhysicalExamsId = os
  .route({
    method: 'PUT',
    path: '/api/patient_physical_exams/{id}',
    tags: ['Clinical'],
    description: 'Update an existing patient physical exam for CQM',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiPatientPhysicalExamsId = os
  .route({
    method: 'PATCH',
    path: '/api/patient_physical_exams/{id}',
    tags: ['Clinical'],
    description: 'Update an existing patient physical exam for CQM',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientRiskAssessments = os
  .route({ method: 'GET', path: '/api/patient_risk_assessments', tags: ['Clinical'] })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z
          .array(PatientRiskAssessmentSchema)
          .meta({ description: 'result data' })
          .exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPatientRiskAssessments = os
  .route({
    method: 'POST',
    path: '/api/patient_risk_assessments',
    tags: ['Clinical'],
    successStatus: 201,
  })
  .input(
    z.object({
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(PatientRiskAssessmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientRiskAssessmentsId = os
  .route({ method: 'GET', path: '/api/patient_risk_assessments/{id}', tags: ['Clinical'] })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(PatientRiskAssessmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPatientRiskAssessmentsId = os
  .route({
    method: 'PUT',
    path: '/api/patient_risk_assessments/{id}',
    tags: ['Clinical'],
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiPatientRiskAssessmentsId = os
  .route({
    method: 'PATCH',
    path: '/api/patient_risk_assessments/{id}',
    tags: ['Clinical'],
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientVaccineRecords = os
  .route({
    method: 'GET',
    path: '/api/patient_vaccine_records',
    tags: ['Clinical'],
    description: 'Retrieve or search patient vaccine records',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      cvx_code: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z
          .array(PatientVaccineRecordSchema)
          .meta({ description: 'result data' })
          .exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPatientVaccineRecords = os
  .route({
    method: 'POST',
    path: '/api/patient_vaccine_records',
    tags: ['Clinical'],
    description: 'Create patient vaccine records',
    successStatus: 201,
  })
  .input(
    z.object({
      cvx_code: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(PatientVaccineRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientVaccineRecordsId = os
  .route({
    method: 'GET',
    path: '/api/patient_vaccine_records/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing patient vaccine records',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      cvx_code: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(PatientVaccineRecordSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPatientVaccineRecordsId = os
  .route({
    method: 'PUT',
    path: '/api/patient_vaccine_records/{id}',
    tags: ['Clinical'],
    description: 'Update an existing patient vaccine records',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      cvx_code: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiPatientVaccineRecordsId = os
  .route({
    method: 'PATCH',
    path: '/api/patient_vaccine_records/{id}',
    tags: ['Clinical'],
    description: 'Update an existing patient vaccine records',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      cvx_code: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatients = os
  .route({
    method: 'GET',
    path: '/api/patients',
    tags: ['Clinical'],
    description: 'Retrieve or search patients',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      first_name: z.string().meta({ description: '' }).exactOptional(),
      last_name: z.string().meta({ description: '' }).exactOptional(),
      preferred_language: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      gender: z.string().meta({ description: '' }).exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      date_of_birth: z.string().meta({ description: '' }).exactOptional(),
      race: z.string().meta({ description: '' }).exactOptional(),
      chart_id: z.string().meta({ description: '' }).exactOptional(),
      email: z.string().meta({ description: '' }).exactOptional(),
      ethnicity: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(PatientSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPatients = os
  .route({
    method: 'POST',
    path: '/api/patients',
    tags: ['Clinical'],
    description: 'Create patient',
    successStatus: 201,
  })
  .input(
    z.object({
      first_name: z.string().meta({ description: '' }).exactOptional(),
      last_name: z.string().meta({ description: '' }).exactOptional(),
      preferred_language: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      gender: z.string().meta({ description: '' }).exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      date_of_birth: z.string().meta({ description: '' }).exactOptional(),
      race: z.string().meta({ description: '' }).exactOptional(),
      chart_id: z.string().meta({ description: '' }).exactOptional(),
      email: z.string().meta({ description: '' }).exactOptional(),
      ethnicity: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(PatientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientsId = os
  .route({
    method: 'GET',
    path: '/api/patients/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing patient',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      first_name: z.string().meta({ description: '' }).exactOptional(),
      last_name: z.string().meta({ description: '' }).exactOptional(),
      preferred_language: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      gender: z.string().meta({ description: '' }).exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      date_of_birth: z.string().meta({ description: '' }).exactOptional(),
      race: z.string().meta({ description: '' }).exactOptional(),
      chart_id: z.string().meta({ description: '' }).exactOptional(),
      email: z.string().meta({ description: '' }).exactOptional(),
      ethnicity: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(PatientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPatientsId = os
  .route({
    method: 'PUT',
    path: '/api/patients/{id}',
    tags: ['Clinical'],
    description: 'Update an existing patient',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      first_name: z.string().meta({ description: '' }).exactOptional(),
      last_name: z.string().meta({ description: '' }).exactOptional(),
      preferred_language: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      gender: z.string().meta({ description: '' }).exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      date_of_birth: z.string().meta({ description: '' }).exactOptional(),
      race: z.string().meta({ description: '' }).exactOptional(),
      chart_id: z.string().meta({ description: '' }).exactOptional(),
      email: z.string().meta({ description: '' }).exactOptional(),
      ethnicity: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPatientsId = os
  .route({
    method: 'DELETE',
    path: '/api/patients/{id}',
    tags: ['Clinical'],
    description: 'Delete an existing patient',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      first_name: z.string().meta({ description: '' }).exactOptional(),
      last_name: z.string().meta({ description: '' }).exactOptional(),
      preferred_language: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      gender: z.string().meta({ description: '' }).exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      date_of_birth: z.string().meta({ description: '' }).exactOptional(),
      race: z.string().meta({ description: '' }).exactOptional(),
      chart_id: z.string().meta({ description: '' }).exactOptional(),
      email: z.string().meta({ description: '' }).exactOptional(),
      ethnicity: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiPatientsId = os
  .route({
    method: 'PATCH',
    path: '/api/patients/{id}',
    tags: ['Clinical'],
    description: 'Update an existing patient',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      first_name: z.string().meta({ description: '' }).exactOptional(),
      last_name: z.string().meta({ description: '' }).exactOptional(),
      preferred_language: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      gender: z.string().meta({ description: '' }).exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      date_of_birth: z.string().meta({ description: '' }).exactOptional(),
      race: z.string().meta({ description: '' }).exactOptional(),
      chart_id: z.string().meta({ description: '' }).exactOptional(),
      email: z.string().meta({ description: '' }).exactOptional(),
      ethnicity: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientsIdCcda = os
  .route({
    method: 'GET',
    path: '/api/patients/{id}/ccda',
    tags: ['Clinical'],
    description: 'Retrieve patient CCDA',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      first_name: z.string().meta({ description: '' }).exactOptional(),
      last_name: z.string().meta({ description: '' }).exactOptional(),
      preferred_language: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      gender: z.string().meta({ description: '' }).exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      date_of_birth: z.string().meta({ description: '' }).exactOptional(),
      race: z.string().meta({ description: '' }).exactOptional(),
      chart_id: z.string().meta({ description: '' }).exactOptional(),
      email: z.string().meta({ description: '' }).exactOptional(),
      ethnicity: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientsIdOnpatientAccess = os
  .route({
    method: 'GET',
    path: '/api/patients/{id}/onpatient_access',
    tags: ['Clinical'],
    description: 'Retrieve or search existing onpatient access invites',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      first_name: z.string().meta({ description: '' }).exactOptional(),
      last_name: z.string().meta({ description: '' }).exactOptional(),
      preferred_language: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      gender: z.string().meta({ description: '' }).exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      date_of_birth: z.string().meta({ description: '' }).exactOptional(),
      race: z.string().meta({ description: '' }).exactOptional(),
      chart_id: z.string().meta({ description: '' }).exactOptional(),
      email: z.string().meta({ description: '' }).exactOptional(),
      ethnicity: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(PatientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPatientsIdOnpatientAccess = os
  .route({
    method: 'POST',
    path: '/api/patients/{id}/onpatient_access',
    tags: ['Clinical'],
    description: 'Send new onpatient invite to patient',
    successStatus: 201,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      first_name: z.string().meta({ description: '' }).exactOptional(),
      last_name: z.string().meta({ description: '' }).exactOptional(),
      preferred_language: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      gender: z.string().meta({ description: '' }).exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      date_of_birth: z.string().meta({ description: '' }).exactOptional(),
      race: z.string().meta({ description: '' }).exactOptional(),
      chart_id: z.string().meta({ description: '' }).exactOptional(),
      email: z.string().meta({ description: '' }).exactOptional(),
      ethnicity: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(PatientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPatientsIdOnpatientAccess = os
  .route({
    method: 'DELETE',
    path: '/api/patients/{id}/onpatient_access',
    tags: ['Clinical'],
    description: 'Revoke sent onpatient invites',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      first_name: z.string().meta({ description: '' }).exactOptional(),
      last_name: z.string().meta({ description: '' }).exactOptional(),
      preferred_language: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      gender: z.string().meta({ description: '' }).exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      date_of_birth: z.string().meta({ description: '' }).exactOptional(),
      race: z.string().meta({ description: '' }).exactOptional(),
      chart_id: z.string().meta({ description: '' }).exactOptional(),
      email: z.string().meta({ description: '' }).exactOptional(),
      ethnicity: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientsIdQrda1 = os
  .route({
    method: 'GET',
    path: '/api/patients/{id}/qrda1',
    tags: ['Clinical'],
    description: 'Retrieve patient QRDA1',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      first_name: z.string().meta({ description: '' }).exactOptional(),
      last_name: z.string().meta({ description: '' }).exactOptional(),
      preferred_language: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      gender: z.string().meta({ description: '' }).exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      date_of_birth: z.string().meta({ description: '' }).exactOptional(),
      race: z.string().meta({ description: '' }).exactOptional(),
      chart_id: z.string().meta({ description: '' }).exactOptional(),
      email: z.string().meta({ description: '' }).exactOptional(),
      ethnicity: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientsSummary = os
  .route({ method: 'GET', path: '/api/patients_summary', tags: ['Clinical'] })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      first_name: z.string().meta({ description: '' }).exactOptional(),
      last_name: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      gender: z.string().meta({ description: '' }).exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      date_of_birth: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(PatientSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPatientsSummary = os
  .route({ method: 'POST', path: '/api/patients_summary', tags: ['Clinical'], successStatus: 201 })
  .input(
    z.object({
      first_name: z.string().meta({ description: '' }).exactOptional(),
      last_name: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      gender: z.string().meta({ description: '' }).exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      date_of_birth: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(PatientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientsSummaryId = os
  .route({ method: 'GET', path: '/api/patients_summary/{id}', tags: ['Clinical'] })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      first_name: z.string().meta({ description: '' }).exactOptional(),
      last_name: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      gender: z.string().meta({ description: '' }).exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      date_of_birth: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(PatientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiPatientsSummaryId = os
  .route({
    method: 'PUT',
    path: '/api/patients_summary/{id}',
    tags: ['Clinical'],
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      first_name: z.string().meta({ description: '' }).exactOptional(),
      last_name: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      gender: z.string().meta({ description: '' }).exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      date_of_birth: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiPatientsSummaryId = os
  .route({
    method: 'DELETE',
    path: '/api/patients_summary/{id}',
    tags: ['Clinical'],
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      first_name: z.string().meta({ description: '' }).exactOptional(),
      last_name: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      gender: z.string().meta({ description: '' }).exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      date_of_birth: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiPatientsSummaryId = os
  .route({
    method: 'PATCH',
    path: '/api/patients_summary/{id}',
    tags: ['Clinical'],
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      first_name: z.string().meta({ description: '' }).exactOptional(),
      last_name: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      gender: z.string().meta({ description: '' }).exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      date_of_birth: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPrescriptionMessages = os
  .route({
    method: 'GET',
    path: '/api/prescription_messages',
    tags: ['Clinical'],
    description: 'Retrieve or search prescription messages',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      parent_message: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z
          .array(PrescriptionMessageSchema)
          .meta({ description: 'result data' })
          .exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPrescriptionMessagesId = os
  .route({
    method: 'GET',
    path: '/api/prescription_messages/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing prescription message',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      parent_message: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(PrescriptionMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProblems = os
  .route({
    method: 'GET',
    path: '/api/problems',
    tags: ['Clinical'],
    description: 'Retrieve or search patient problems',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(PatientProblemSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiProblems = os
  .route({
    method: 'POST',
    path: '/api/problems',
    tags: ['Clinical'],
    description: 'Create patient problems',
    successStatus: 201,
  })
  .input(
    z.object({
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(PatientProblemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProblemsId = os
  .route({
    method: 'GET',
    path: '/api/problems/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing patient problems',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(PatientProblemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiProblemsId = os
  .route({
    method: 'PUT',
    path: '/api/problems/{id}',
    tags: ['Clinical'],
    description: 'Update an existing patient problems',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiProblemsId = os
  .route({
    method: 'PATCH',
    path: '/api/problems/{id}',
    tags: ['Clinical'],
    description: 'Update an existing patient problems',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProcedures = os
  .route({ method: 'GET', path: '/api/procedures', tags: ['Billing'] })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      mu_date: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      mu_date_range: z.string().meta({ description: '' }).exactOptional(),
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      service_date: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(BillingLineItemSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProceduresId = os
  .route({ method: 'GET', path: '/api/procedures/{id}', tags: ['Billing'] })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      mu_date: z.string().meta({ description: '' }).exactOptional(),
      patient: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      mu_date_range: z.string().meta({ description: '' }).exactOptional(),
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      service_date: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(BillingLineItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiReminderProfiles = os
  .route({
    method: 'GET',
    path: '/api/reminder_profiles',
    tags: ['Clinical'],
    description: 'Retrieve or search reminder profiles',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(ReminderProfileSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiReminderProfiles = os
  .route({
    method: 'POST',
    path: '/api/reminder_profiles',
    tags: ['Clinical'],
    description: 'Create reminder profile',
    successStatus: 201,
  })
  .input(
    z.object({
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(ReminderProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiReminderProfilesId = os
  .route({
    method: 'GET',
    path: '/api/reminder_profiles/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing reminder profile',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(ReminderProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiReminderProfilesId = os
  .route({
    method: 'PUT',
    path: '/api/reminder_profiles/{id}',
    tags: ['Clinical'],
    description: 'Update an existing reminder profile',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiReminderProfilesId = os
  .route({
    method: 'DELETE',
    path: '/api/reminder_profiles/{id}',
    tags: ['Clinical'],
    description: 'Delete an existing reminder profile',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiReminderProfilesId = os
  .route({
    method: 'PATCH',
    path: '/api/reminder_profiles/{id}',
    tags: ['Clinical'],
    description: 'Update an existing reminder profile',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSublabs = os
  .route({
    method: 'GET',
    path: '/api/sublabs',
    tags: ['Clinical'],
    description: 'Retrieve or search sub vendors',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(LabVendorLocationSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiSublabs = os
  .route({
    method: 'POST',
    path: '/api/sublabs',
    tags: ['Clinical'],
    description:
      'Create sub-vendors\n\n- When you get orders, submit them via `/api/lab_orders`, such that doctors can see them in drchrono.\n\n- When results come in, submit the result document PDF via `/api/lab_documents` and submit the results data via `/api/lab_results`\n\n- Update `/api/lab_orders` status\n',
    successStatus: 201,
  })
  .output(LabVendorLocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiSublabsId = os
  .route({
    method: 'GET',
    path: '/api/sublabs/{id}',
    tags: ['Clinical'],
    description: 'Retrieve an existing sub vendor',
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'A unique integer value identifying this lab vendor location.' }),
    }),
  )
  .output(LabVendorLocationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiSublabsId = os
  .route({
    method: 'PUT',
    path: '/api/sublabs/{id}',
    tags: ['Clinical'],
    description: 'Update an existing sub vendor',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'A unique integer value identifying this lab vendor location.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiSublabsId = os
  .route({
    method: 'DELETE',
    path: '/api/sublabs/{id}',
    tags: ['Clinical'],
    description: 'Delete an existing sub vendor',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'A unique integer value identifying this lab vendor location.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiSublabsId = os
  .route({
    method: 'PATCH',
    path: '/api/sublabs/{id}',
    tags: ['Clinical'],
    description: 'Update an existing sub vendor',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'A unique integer value identifying this lab vendor location.' }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTaskCategories = os
  .route({
    method: 'GET',
    path: '/api/task_categories',
    tags: ['PracticeManagement'],
    description: 'Retrieve or search task categories',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(TaskCategorySchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTaskCategories = os
  .route({
    method: 'POST',
    path: '/api/task_categories',
    tags: ['PracticeManagement'],
    description: 'Create a task category',
    successStatus: 201,
  })
  .input(z.object({ since: z.string().meta({ description: '' }).exactOptional() }))
  .output(TaskCategorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTaskCategoriesId = os
  .route({
    method: 'GET',
    path: '/api/task_categories/{id}',
    tags: ['PracticeManagement'],
    description: 'Retrieve an existing task category',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(TaskCategorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTaskCategoriesId = os
  .route({
    method: 'PUT',
    path: '/api/task_categories/{id}',
    tags: ['PracticeManagement'],
    description: 'Update an existing task category',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiTaskCategoriesId = os
  .route({
    method: 'PATCH',
    path: '/api/task_categories/{id}',
    tags: ['PracticeManagement'],
    description: 'Update an existing task category',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTaskNotes = os
  .route({
    method: 'GET',
    path: '/api/task_notes',
    tags: ['PracticeManagement'],
    description: 'Retrieve or search task notes',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      task: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(TaskNoteSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTaskNotes = os
  .route({
    method: 'POST',
    path: '/api/task_notes',
    tags: ['PracticeManagement'],
    description: 'Create a task note',
    successStatus: 201,
  })
  .input(
    z.object({
      task: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(TaskNoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTaskNotesId = os
  .route({
    method: 'GET',
    path: '/api/task_notes/{id}',
    tags: ['PracticeManagement'],
    description: 'Retrieve an existing task note',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      task: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(TaskNoteSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTaskNotesId = os
  .route({
    method: 'PUT',
    path: '/api/task_notes/{id}',
    tags: ['PracticeManagement'],
    description: 'Update an existing task note',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      task: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiTaskNotesId = os
  .route({
    method: 'PATCH',
    path: '/api/task_notes/{id}',
    tags: ['PracticeManagement'],
    description: 'Update an existing task note',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      task: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTaskStatuses = os
  .route({
    method: 'GET',
    path: '/api/task_statuses',
    tags: ['PracticeManagement'],
    description: 'Retrieve or search task statuses',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(TaskStatusSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTaskStatuses = os
  .route({
    method: 'POST',
    path: '/api/task_statuses',
    tags: ['PracticeManagement'],
    description: 'Create a task status',
    successStatus: 201,
  })
  .input(z.object({ since: z.string().meta({ description: '' }).exactOptional() }))
  .output(TaskStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTaskStatusesId = os
  .route({
    method: 'GET',
    path: '/api/task_statuses/{id}',
    tags: ['PracticeManagement'],
    description: 'Retrieve an existing task status',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(TaskStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTaskStatusesId = os
  .route({
    method: 'PUT',
    path: '/api/task_statuses/{id}',
    tags: ['PracticeManagement'],
    description: 'Update an existing task status',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiTaskStatusesId = os
  .route({
    method: 'PATCH',
    path: '/api/task_statuses/{id}',
    tags: ['PracticeManagement'],
    description: 'Update an existing task status',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      since: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTaskTemplates = os
  .route({
    method: 'GET',
    path: '/api/task_templates',
    tags: ['PracticeManagement'],
    description: 'Retrieve or search task templates',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      assignee_user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      status: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      assignee_group: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      category: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(TaskTemplateSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTaskTemplates = os
  .route({
    method: 'POST',
    path: '/api/task_templates',
    tags: ['PracticeManagement'],
    description: 'Create a task template',
    successStatus: 201,
  })
  .input(
    z.object({
      assignee_user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      status: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      assignee_group: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      category: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(TaskTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTaskTemplatesId = os
  .route({
    method: 'GET',
    path: '/api/task_templates/{id}',
    tags: ['PracticeManagement'],
    description: 'Retrieve an existing task template',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      assignee_user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      status: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      assignee_group: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      category: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(TaskTemplateSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTaskTemplatesId = os
  .route({
    method: 'PUT',
    path: '/api/task_templates/{id}',
    tags: ['PracticeManagement'],
    description: 'Update an existing task template',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      assignee_user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      status: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      assignee_group: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      category: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiTaskTemplatesId = os
  .route({
    method: 'PATCH',
    path: '/api/task_templates/{id}',
    tags: ['PracticeManagement'],
    description: 'Update an existing task template',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      assignee_user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      status: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      assignee_group: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      category: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTasks = os
  .route({
    method: 'GET',
    path: '/api/tasks',
    tags: ['PracticeManagement'],
    description: 'Retrieve or search tasks',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      status: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      category: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      due_at_date: z.string().meta({ description: '' }).exactOptional(),
      due_at_unknown: z.string().meta({ description: '' }).exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      due_at_since: z.string().meta({ description: '' }).exactOptional(),
      assignee_user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      assignee_group: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      due_at_range: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(TaskSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiTasks = os
  .route({
    method: 'POST',
    path: '/api/tasks',
    tags: ['PracticeManagement'],
    description: 'Create a task',
    successStatus: 201,
  })
  .input(
    z.object({
      status: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      category: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      due_at_date: z.string().meta({ description: '' }).exactOptional(),
      due_at_unknown: z.string().meta({ description: '' }).exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      due_at_since: z.string().meta({ description: '' }).exactOptional(),
      assignee_user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      assignee_group: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      due_at_range: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(TaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTasksId = os
  .route({
    method: 'GET',
    path: '/api/tasks/{id}',
    tags: ['PracticeManagement'],
    description: 'Retrieve an existing task',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      status: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      category: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      due_at_date: z.string().meta({ description: '' }).exactOptional(),
      due_at_unknown: z.string().meta({ description: '' }).exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      due_at_since: z.string().meta({ description: '' }).exactOptional(),
      assignee_user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      assignee_group: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      due_at_range: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .output(TaskSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiTasksId = os
  .route({
    method: 'PUT',
    path: '/api/tasks/{id}',
    tags: ['PracticeManagement'],
    description: 'Update an existing task',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      status: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      category: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      due_at_date: z.string().meta({ description: '' }).exactOptional(),
      due_at_unknown: z.string().meta({ description: '' }).exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      due_at_since: z.string().meta({ description: '' }).exactOptional(),
      assignee_user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      assignee_group: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      due_at_range: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiTasksId = os
  .route({
    method: 'PATCH',
    path: '/api/tasks/{id}',
    tags: ['PracticeManagement'],
    description: 'Update an existing task',
    successStatus: 204,
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      status: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      category: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      due_at_date: z.string().meta({ description: '' }).exactOptional(),
      due_at_unknown: z.string().meta({ description: '' }).exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      due_at_since: z.string().meta({ description: '' }).exactOptional(),
      assignee_user: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      assignee_group: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      due_at_range: z.string().meta({ description: '' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransactions = os
  .route({
    method: 'GET',
    path: '/api/transactions',
    tags: ['Billing'],
    description: 'Retrieve or search insurance transactions associated with billing line items',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      line_item: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      posted_date: z.string().meta({ description: '' }).exactOptional(),
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z
          .array(LineItemTransactionSchema)
          .meta({ description: 'result data' })
          .exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTransactionsId = os
  .route({
    method: 'GET',
    path: '/api/transactions/{id}',
    tags: ['Billing'],
    description: 'Retrieve an existing insurance transaction',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      line_item: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      posted_date: z.string().meta({ description: '' }).exactOptional(),
      appointment: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
      since: z.string().meta({ description: '' }).exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(LineItemTransactionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserGroups = os
  .route({
    method: 'GET',
    path: '/api/user_groups',
    tags: ['Administrative'],
    description: 'Retrieve or search user groups',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(UserProfilesGroupSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUserGroupsId = os
  .route({
    method: 'GET',
    path: '/api/user_groups/{id}',
    tags: ['Administrative'],
    description: 'Retrieve an existing user group',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(UserProfilesGroupSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsers = os
  .route({
    method: 'GET',
    path: '/api/users',
    tags: ['Administrative'],
    description:
      'Retrieve or search users, `/api/users/current` can be used to identify logged in user, it will redirect to `/api/users/{current_user_id}`',
  })
  .input(
    z.object({
      cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
      page_size: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: 'Number of results to return per page.' })
        .exactOptional(),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        data: z.array(UserProfileSchema).meta({ description: 'result data' }).exactOptional(),
        next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
        previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
      })
      .meta({ description: 'Paginated Result' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiUsersId = os
  .route({
    method: 'GET',
    path: '/api/users/{id}',
    tags: ['Administrative'],
    description:
      'Retrieve an existing user, `/api/users/current` can be used to identify logged in user, it will redirect to `/api/users/{current_user_id}`',
  })
  .input(
    z.object({
      id: z.string().meta({ description: '' }),
      doctor: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ description: '' })
        .exactOptional(),
    }),
  )
  .output(UserProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
