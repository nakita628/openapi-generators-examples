import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(PatientAllergySchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(PatientAmendmentSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(AppointmentProfileSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'profile?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(AppointmentTemplateSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'profile?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'profile?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'profile?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'profile?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'profile?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'status?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'date_range?': type('string').describe(''),
      'date?': type('string').describe(''),
    }),
  )
  .output(
    type({
      'data?': type(AppointmentSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'status?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'date_range?': type('string').describe(''),
      'date?': type('string').describe(''),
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
    type({
      id: type('string').describe(''),
      'status?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'date_range?': type('string').describe(''),
      'date?': type('string').describe(''),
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
    type({
      id: type('string').describe(''),
      'status?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'date_range?': type('string').describe(''),
      'date?': type('string').describe(''),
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
    type({
      id: type('string').describe(''),
      'status?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'date_range?': type('string').describe(''),
      'date?': type('string').describe(''),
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
    type({
      id: type('string').describe(''),
      'status?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'date_range?': type('string').describe(''),
      'date?': type('string').describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(BillingProfileSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'plan_type?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(CarePlanSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'plan_type?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(CarePlanSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCareTeamMembers = os
  .route({ method: 'GET', path: '/api/care_team_members', tags: ['Clinical'] })
  .input(
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(CareTeamMemberSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiCareTeamMembersId = os
  .route({ method: 'GET', path: '/api/care_team_members/{id}', tags: ['Clinical'] })
  .input(
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(ClaimBillingNotesSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'clinical_note_template?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(SoapNoteLineItemFieldTypeSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      id: type('string').describe(''),
      'clinical_note_template?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'clinical_note_field?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'clinical_note_template?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(SoapNoteLineItemFieldValueSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'clinical_note_field?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'clinical_note_template?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'clinical_note_field?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'clinical_note_template?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'clinical_note_field?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'clinical_note_template?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'clinical_note_field?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'clinical_note_template?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(SoapNoteCustomReportSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(SoapNoteCustomReportSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClinicalNotes = os
  .route({ method: 'GET', path: '/api/clinical_notes', tags: ['Clinical'] })
  .input(
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'date_range?': type('string').describe(''),
      'date?': type('string').describe(''),
    }),
  )
  .output(
    type({
      'data?': type(ClinicalNoteSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiClinicalNotesId = os
  .route({ method: 'GET', path: '/api/clinical_notes/{id}', tags: ['Clinical'] })
  .input(
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'date_range?': type('string').describe(''),
      'date?': type('string').describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(PhoneCallLogSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(ConsentFormSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(CustomAppointmentFieldTypeSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(CustomPatientFieldTypeSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'since?': type('string').describe(''),
      'user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'name?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(CustomInsurancePlanNameSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      id: type('string').describe(''),
      'since?': type('string').describe(''),
      'user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'name?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(CustomVitalTypeSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(DoctorSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(ScannedClinicalDocumentSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'appointment_date?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'query_date_range?': type('string').describe(''),
      'appointment_date_range?': type('string').describe(''),
      'query_date?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(CoverageSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      id: type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'appointment_date?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'query_date_range?': type('string').describe(''),
      'appointment_date_range?': type('string').describe(''),
      'query_date?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(EOBObjectSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(EOBObjectSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFeeSchedules = os
  .route({ method: 'GET', path: '/api/fee_schedules', tags: ['Clinical'] })
  .input(
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'code?': type('string').describe(''),
      'code_type?': type('string').describe(''),
      'since?': type('string').describe(''),
      'payer_id?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(DoctorFeeScheduleSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiFeeSchedulesId = os
  .route({ method: 'GET', path: '/api/fee_schedules/{id}', tags: ['Clinical'] })
  .input(
    type({
      id: type('string').describe(''),
      'code?': type('string').describe(''),
      'code_type?': type('string').describe(''),
      'since?': type('string').describe(''),
      'payer_id?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'mu_date?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'mu_date_range?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(ImplantableDeviceSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      id: type('string').describe(''),
      'mu_date?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'mu_date_range?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(ImplantableDeviceSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiInsurances = os
  .route({ method: 'GET', path: '/api/insurances', tags: ['Clinical'] })
  .input(
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      payer_type: type('string').describe(''),
      'term?': type('string').describe(''),
    }),
  )
  .output(
    type({
      'data?': type(InsuranceSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiInsurancesId = os
  .route({ method: 'GET', path: '/api/insurances/{id}', tags: ['Clinical'] })
  .input(
    type({
      id: type('string').describe(''),
      payer_type: type('string').describe(''),
      'term?': type('string').describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(InventoryCategorySchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      id: type('string').describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'status?': type('string').describe(''),
      'cvx_code?': type('string').describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(InventoryVaccineSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'status?': type('string').describe(''),
      'cvx_code?': type('string').describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'status?': type('string').describe(''),
      'cvx_code?': type('string').describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(LabOrderDocumentSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(LabOrderSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLabOrdersSummary = os
  .route({ method: 'GET', path: '/api/lab_orders_summary', tags: ['Clinical'] })
  .input(
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(LabOrderSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiLabOrdersSummaryId = os
  .route({ method: 'GET', path: '/api/lab_orders_summary/{id}', tags: ['Clinical'] })
  .input(
    type({
      id: type('string').describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'order?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(LabResultSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'order?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'order?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'order?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'order?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'order?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'order?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(LabTestSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'order?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'order?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'order?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'order?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'order?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'posted_date?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'service_date?': type('string').describe(''),
    }),
  )
  .output(
    type({
      'data?': type(BillingLineItemSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'posted_date?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'service_date?': type('string').describe(''),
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
    type({
      id: type('string').describe(''),
      'posted_date?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'service_date?': type('string').describe(''),
    }),
  )
  .output(BillingLineItemSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putApiLineItemsId = os
  .route({ method: 'PUT', path: '/api/line_items/{id}', tags: ['Billing'], successStatus: 204 })
  .input(
    type({
      id: type('string').describe(''),
      'posted_date?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'service_date?': type('string').describe(''),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteApiLineItemsId = os
  .route({ method: 'DELETE', path: '/api/line_items/{id}', tags: ['Billing'], successStatus: 204 })
  .input(
    type({
      id: type('string').describe(''),
      'posted_date?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'service_date?': type('string').describe(''),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiLineItemsId = os
  .route({ method: 'PATCH', path: '/api/line_items/{id}', tags: ['Billing'], successStatus: 204 })
  .input(
    type({
      id: type('string').describe(''),
      'posted_date?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'service_date?': type('string').describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(PatientDrugSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'responsible_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'updated_since?': type('string').describe(''),
      'received_since?': type('string').describe(''),
      'owner?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'type?': type('string').describe(''),
    }),
  )
  .output(
    type({
      'data?': type(DoctorMessageSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'responsible_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'updated_since?': type('string').describe(''),
      'received_since?': type('string').describe(''),
      'owner?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'type?': type('string').describe(''),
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
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'responsible_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'updated_since?': type('string').describe(''),
      'received_since?': type('string').describe(''),
      'owner?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'type?': type('string').describe(''),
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
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'responsible_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'updated_since?': type('string').describe(''),
      'received_since?': type('string').describe(''),
      'owner?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'type?': type('string').describe(''),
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
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'responsible_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'updated_since?': type('string').describe(''),
      'received_since?': type('string').describe(''),
      'owner?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'type?': type('string').describe(''),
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
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'responsible_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'updated_since?': type('string').describe(''),
      'received_since?': type('string').describe(''),
      'owner?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'type?': type('string').describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(OfficeSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(PatientCommunicationSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(PatientFlagTypeSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(PatientInterventionSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientLabResults = os
  .route({ method: 'GET', path: '/api/patient_lab_results', tags: ['Clinical'] })
  .input(
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'ordering_doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(PatientLabResultSetSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'ordering_doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(PatientLabResultSetSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientLabResultsId = os
  .route({ method: 'GET', path: '/api/patient_lab_results/{id}', tags: ['Clinical'] })
  .input(
    type({
      id: type('string').describe(''),
      'ordering_doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'ordering_doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'ordering_doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'ordering_doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientMessages = os
  .route({ method: 'GET', path: '/api/patient_messages', tags: ['Clinical'] })
  .input(
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(PatientMessageSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPatientMessages = os
  .route({ method: 'POST', path: '/api/patient_messages', tags: ['Clinical'], successStatus: 201 })
  .input(
    type({
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(PatientMessageSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientMessagesId = os
  .route({ method: 'GET', path: '/api/patient_messages/{id}', tags: ['Clinical'] })
  .input(
    type({
      id: type('string').describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'since?': type('string').describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(CashPaymentLogSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      id: type('string').describe(''),
      'since?': type('string').describe(''),
      'office?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(CashPaymentSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(PatientPhysicalExamSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientRiskAssessments = os
  .route({ method: 'GET', path: '/api/patient_risk_assessments', tags: ['Clinical'] })
  .input(
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(PatientRiskAssessmentSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(PatientRiskAssessmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientRiskAssessmentsId = os
  .route({ method: 'GET', path: '/api/patient_risk_assessments/{id}', tags: ['Clinical'] })
  .input(
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'cvx_code?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(PatientVaccineRecordSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'cvx_code?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'cvx_code?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'cvx_code?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'cvx_code?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'preferred_language?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
      'race?': type('string').describe(''),
      'chart_id?': type('string').describe(''),
      'email?': type('string').describe(''),
      'ethnicity?': type('string').describe(''),
    }),
  )
  .output(
    type({
      'data?': type(PatientSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'preferred_language?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
      'race?': type('string').describe(''),
      'chart_id?': type('string').describe(''),
      'email?': type('string').describe(''),
      'ethnicity?': type('string').describe(''),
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
    type({
      id: type('string').describe(''),
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'preferred_language?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
      'race?': type('string').describe(''),
      'chart_id?': type('string').describe(''),
      'email?': type('string').describe(''),
      'ethnicity?': type('string').describe(''),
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
    type({
      id: type('string').describe(''),
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'preferred_language?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
      'race?': type('string').describe(''),
      'chart_id?': type('string').describe(''),
      'email?': type('string').describe(''),
      'ethnicity?': type('string').describe(''),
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
    type({
      id: type('string').describe(''),
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'preferred_language?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
      'race?': type('string').describe(''),
      'chart_id?': type('string').describe(''),
      'email?': type('string').describe(''),
      'ethnicity?': type('string').describe(''),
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
    type({
      id: type('string').describe(''),
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'preferred_language?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
      'race?': type('string').describe(''),
      'chart_id?': type('string').describe(''),
      'email?': type('string').describe(''),
      'ethnicity?': type('string').describe(''),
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
    type({
      id: type('string').describe(''),
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'preferred_language?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
      'race?': type('string').describe(''),
      'chart_id?': type('string').describe(''),
      'email?': type('string').describe(''),
      'ethnicity?': type('string').describe(''),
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
    type({
      id: type('string').describe(''),
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'preferred_language?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
      'race?': type('string').describe(''),
      'chart_id?': type('string').describe(''),
      'email?': type('string').describe(''),
      'ethnicity?': type('string').describe(''),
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
    type({
      id: type('string').describe(''),
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'preferred_language?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
      'race?': type('string').describe(''),
      'chart_id?': type('string').describe(''),
      'email?': type('string').describe(''),
      'ethnicity?': type('string').describe(''),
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
    type({
      id: type('string').describe(''),
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'preferred_language?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
      'race?': type('string').describe(''),
      'chart_id?': type('string').describe(''),
      'email?': type('string').describe(''),
      'ethnicity?': type('string').describe(''),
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
    type({
      id: type('string').describe(''),
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'preferred_language?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
      'race?': type('string').describe(''),
      'chart_id?': type('string').describe(''),
      'email?': type('string').describe(''),
      'ethnicity?': type('string').describe(''),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientsSummary = os
  .route({ method: 'GET', path: '/api/patients_summary', tags: ['Clinical'] })
  .input(
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
    }),
  )
  .output(
    type({
      'data?': type(PatientSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postApiPatientsSummary = os
  .route({ method: 'POST', path: '/api/patients_summary', tags: ['Clinical'], successStatus: 201 })
  .input(
    type({
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
    }),
  )
  .output(PatientSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiPatientsSummaryId = os
  .route({ method: 'GET', path: '/api/patients_summary/{id}', tags: ['Clinical'] })
  .input(
    type({
      id: type('string').describe(''),
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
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
    type({
      id: type('string').describe(''),
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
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
    type({
      id: type('string').describe(''),
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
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
    type({
      id: type('string').describe(''),
      'first_name?': type('string').describe(''),
      'last_name?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'gender?': type('string').describe(''),
      'since?': type('string').describe(''),
      'date_of_birth?': type('string').describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'parent_message?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(PrescriptionMessageSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      id: type('string').describe(''),
      'parent_message?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(PatientProblemSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProcedures = os
  .route({ method: 'GET', path: '/api/procedures', tags: ['Billing'] })
  .input(
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'mu_date?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'mu_date_range?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'service_date?': type('string').describe(''),
    }),
  )
  .output(
    type({
      'data?': type(BillingLineItemSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiProceduresId = os
  .route({ method: 'GET', path: '/api/procedures/{id}', tags: ['Billing'] })
  .input(
    type({
      id: type('string').describe(''),
      'mu_date?': type('string').describe(''),
      'patient?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'mu_date_range?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'service_date?': type('string').describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(ReminderProfileSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
    }),
  )
  .output(
    type({
      'data?': type(LabVendorLocationSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('A unique integer value identifying this lab vendor location.'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('A unique integer value identifying this lab vendor location.'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('A unique integer value identifying this lab vendor location.'),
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
    type({
      id: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('A unique integer value identifying this lab vendor location.'),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'since?': type('string').describe(''),
    }),
  )
  .output(
    type({
      'data?': type(TaskCategorySchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
  .input(type({ 'since?': type('string').describe('') }))
  .output(TaskCategorySchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTaskCategoriesId = os
  .route({
    method: 'GET',
    path: '/api/task_categories/{id}',
    tags: ['PracticeManagement'],
    description: 'Retrieve an existing task category',
  })
  .input(type({ id: type('string').describe(''), 'since?': type('string').describe('') }))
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
  .input(type({ id: type('string').describe(''), 'since?': type('string').describe('') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiTaskCategoriesId = os
  .route({
    method: 'PATCH',
    path: '/api/task_categories/{id}',
    tags: ['PracticeManagement'],
    description: 'Update an existing task category',
    successStatus: 204,
  })
  .input(type({ id: type('string').describe(''), 'since?': type('string').describe('') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTaskNotes = os
  .route({
    method: 'GET',
    path: '/api/task_notes',
    tags: ['PracticeManagement'],
    description: 'Retrieve or search task notes',
  })
  .input(
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'task?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
    }),
  )
  .output(
    type({
      'data?': type(TaskNoteSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'task?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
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
    type({
      id: type('string').describe(''),
      'task?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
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
    type({
      id: type('string').describe(''),
      'task?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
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
    type({
      id: type('string').describe(''),
      'task?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'since?': type('string').describe(''),
    }),
  )
  .output(
    type({
      'data?': type(TaskStatusSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
  .input(type({ 'since?': type('string').describe('') }))
  .output(TaskStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTaskStatusesId = os
  .route({
    method: 'GET',
    path: '/api/task_statuses/{id}',
    tags: ['PracticeManagement'],
    description: 'Retrieve an existing task status',
  })
  .input(type({ id: type('string').describe(''), 'since?': type('string').describe('') }))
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
  .input(type({ id: type('string').describe(''), 'since?': type('string').describe('') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchApiTaskStatusesId = os
  .route({
    method: 'PATCH',
    path: '/api/task_statuses/{id}',
    tags: ['PracticeManagement'],
    description: 'Update an existing task status',
    successStatus: 204,
  })
  .input(type({ id: type('string').describe(''), 'since?': type('string').describe('') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getApiTaskTemplates = os
  .route({
    method: 'GET',
    path: '/api/task_templates',
    tags: ['PracticeManagement'],
    description: 'Retrieve or search task templates',
  })
  .input(
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'assignee_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'status?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'assignee_group?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'category?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(TaskTemplateSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'assignee_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'status?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'assignee_group?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'category?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'assignee_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'status?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'assignee_group?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'category?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'assignee_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'status?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'assignee_group?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'category?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      id: type('string').describe(''),
      'assignee_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'status?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'assignee_group?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'category?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'status?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'category?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'due_at_date?': type('string').describe(''),
      'due_at_unknown?': type('string').describe(''),
      'since?': type('string').describe(''),
      'due_at_since?': type('string').describe(''),
      'assignee_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'assignee_group?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'due_at_range?': type('string').describe(''),
    }),
  )
  .output(
    type({
      'data?': type(TaskSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      'status?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'category?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'due_at_date?': type('string').describe(''),
      'due_at_unknown?': type('string').describe(''),
      'since?': type('string').describe(''),
      'due_at_since?': type('string').describe(''),
      'assignee_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'assignee_group?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'due_at_range?': type('string').describe(''),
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
    type({
      id: type('string').describe(''),
      'status?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'category?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'due_at_date?': type('string').describe(''),
      'due_at_unknown?': type('string').describe(''),
      'since?': type('string').describe(''),
      'due_at_since?': type('string').describe(''),
      'assignee_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'assignee_group?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'due_at_range?': type('string').describe(''),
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
    type({
      id: type('string').describe(''),
      'status?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'category?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'due_at_date?': type('string').describe(''),
      'due_at_unknown?': type('string').describe(''),
      'since?': type('string').describe(''),
      'due_at_since?': type('string').describe(''),
      'assignee_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'assignee_group?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'due_at_range?': type('string').describe(''),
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
    type({
      id: type('string').describe(''),
      'status?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'category?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'due_at_date?': type('string').describe(''),
      'due_at_unknown?': type('string').describe(''),
      'since?': type('string').describe(''),
      'due_at_since?': type('string').describe(''),
      'assignee_user?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'assignee_group?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'due_at_range?': type('string').describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'line_item?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'posted_date?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(LineItemTransactionSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      id: type('string').describe(''),
      'line_item?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'posted_date?': type('string').describe(''),
      'appointment?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
      'since?': type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(UserProfilesGroupSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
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
    type({
      'cursor?': type('string').describe('The pagination cursor value.'),
      'page_size?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe('Number of results to return per page.'),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(
    type({
      'data?': type(UserProfileSchema).array().describe('result data'),
      'next?': type('string').describe('Next Paginated page'),
      'previous?': type('string').describe('Previous paginated page'),
    }).describe('Paginated Result'),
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
    type({
      id: type('string').describe(''),
      'doctor?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .describe(''),
    }),
  )
  .output(UserProfileSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
