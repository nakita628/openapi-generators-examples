import { oc } from '@orpc/contract'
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
} from './components'

export const contract = {
  getApiAllergies: oc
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
    ),
  postApiAllergies: oc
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
    .output(PatientAllergySchema),
  getApiAllergiesId: oc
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
    .output(PatientAllergySchema),
  putApiAllergiesId: oc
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
    ),
  patchApiAllergiesId: oc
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
    ),
  getApiAmendments: oc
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
    ),
  postApiAmendments: oc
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
    .output(PatientAmendmentSchema),
  getApiAmendmentsId: oc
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
    .output(PatientAmendmentSchema),
  putApiAmendmentsId: oc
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
    ),
  deleteApiAmendmentsId: oc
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
    ),
  patchApiAmendmentsId: oc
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
    ),
  getApiAppointmentProfiles: oc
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
    ),
  postApiAppointmentProfiles: oc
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
    .output(AppointmentProfileSchema),
  getApiAppointmentProfilesId: oc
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
    .output(AppointmentProfileSchema),
  putApiAppointmentProfilesId: oc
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
    ),
  deleteApiAppointmentProfilesId: oc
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
    ),
  patchApiAppointmentProfilesId: oc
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
    ),
  getApiAppointmentTemplates: oc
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
    ),
  postApiAppointmentTemplates: oc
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
    .output(AppointmentTemplateSchema),
  getApiAppointmentTemplatesId: oc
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
    .output(AppointmentTemplateSchema),
  putApiAppointmentTemplatesId: oc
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
    ),
  deleteApiAppointmentTemplatesId: oc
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
    ),
  patchApiAppointmentTemplatesId: oc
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
    ),
  getApiAppointments: oc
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
    ),
  postApiAppointments: oc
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
    .output(AppointmentSchema),
  getApiAppointmentsId: oc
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
    .output(AppointmentSchema),
  putApiAppointmentsId: oc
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
    ),
  deleteApiAppointmentsId: oc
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
    ),
  patchApiAppointmentsId: oc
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
    ),
  getApiBillingProfiles: oc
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
    ),
  getApiBillingProfilesId: oc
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
    .output(BillingProfileSchema),
  getApiCarePlans: oc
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
    ),
  getApiCarePlansId: oc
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
    .output(CarePlanSchema),
  getApiCareTeamMembers: oc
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
    ),
  getApiCareTeamMembersId: oc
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
    .output(CareTeamMemberSchema),
  getApiClaimBillingNotes: oc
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
    ),
  postApiClaimBillingNotes: oc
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
    .output(ClaimBillingNotesSchema),
  getApiClaimBillingNotesId: oc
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
    .output(ClaimBillingNotesSchema),
  getApiClinicalNoteFieldTypes: oc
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
    ),
  getApiClinicalNoteFieldTypesId: oc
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
    .output(SoapNoteLineItemFieldTypeSchema),
  getApiClinicalNoteFieldValues: oc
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
    ),
  postApiClinicalNoteFieldValues: oc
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
    .output(SoapNoteLineItemFieldValueSchema),
  getApiClinicalNoteFieldValuesId: oc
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
    .output(SoapNoteLineItemFieldValueSchema),
  putApiClinicalNoteFieldValuesId: oc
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
    ),
  patchApiClinicalNoteFieldValuesId: oc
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
    ),
  getApiClinicalNoteTemplates: oc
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
    ),
  getApiClinicalNoteTemplatesId: oc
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
    .output(SoapNoteCustomReportSchema),
  getApiClinicalNotes: oc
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
    ),
  getApiClinicalNotesId: oc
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
    .output(ClinicalNoteSchema),
  getApiCommLogs: oc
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
    ),
  postApiCommLogs: oc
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
    .output(PhoneCallLogSchema),
  getApiCommLogsId: oc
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
    .output(PhoneCallLogSchema),
  putApiCommLogsId: oc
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
    ),
  patchApiCommLogsId: oc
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
    ),
  getApiConsentForms: oc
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
    ),
  postApiConsentForms: oc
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
    .output(ConsentFormSchema),
  getApiConsentFormsId: oc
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
    .output(ConsentFormSchema),
  putApiConsentFormsId: oc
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
    ),
  patchApiConsentFormsId: oc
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
    ),
  postApiConsentFormsIdApplyToAppointment: oc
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
    ),
  postApiConsentFormsIdUnapplyFromAppointment: oc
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
    ),
  getApiCustomAppointmentFields: oc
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
    ),
  postApiCustomAppointmentFields: oc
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
    .output(CustomAppointmentFieldTypeSchema),
  getApiCustomAppointmentFieldsId: oc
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
    .output(CustomAppointmentFieldTypeSchema),
  putApiCustomAppointmentFieldsId: oc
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
    ),
  patchApiCustomAppointmentFieldsId: oc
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
    ),
  getApiCustomDemographics: oc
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
    ),
  postApiCustomDemographics: oc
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
    .output(CustomPatientFieldTypeSchema),
  getApiCustomDemographicsId: oc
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
    .output(CustomPatientFieldTypeSchema),
  putApiCustomDemographicsId: oc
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
    ),
  patchApiCustomDemographicsId: oc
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
    ),
  getApiCustomInsurancePlanNames: oc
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
    ),
  getApiCustomInsurancePlanNamesId: oc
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
    .output(CustomInsurancePlanNameSchema),
  getApiCustomVitals: oc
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
    ),
  getApiCustomVitalsId: oc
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
    .output(CustomVitalTypeSchema),
  getApiDoctors: oc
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
    ),
  getApiDoctorsId: oc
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
    .output(DoctorSchema),
  getApiDocuments: oc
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
    ),
  postApiDocuments: oc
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
    .output(ScannedClinicalDocumentSchema),
  getApiDocumentsId: oc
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
    .output(ScannedClinicalDocumentSchema),
  putApiDocumentsId: oc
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
    ),
  deleteApiDocumentsId: oc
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
    ),
  patchApiDocumentsId: oc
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
    ),
  getApiEligibilityChecks: oc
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
    ),
  getApiEligibilityChecksId: oc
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
    .output(CoverageSchema),
  getApiEobs: oc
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
    ),
  postApiEobs: oc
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
    .output(EOBObjectSchema),
  getApiEobsId: oc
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
    .output(EOBObjectSchema),
  getApiFeeSchedules: oc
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
    ),
  getApiFeeSchedulesId: oc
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
    .output(DoctorFeeScheduleSchema),
  getApiImplantableDevices: oc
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
    ),
  getApiImplantableDevicesId: oc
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
    .output(ImplantableDeviceSchema),
  getApiInsurances: oc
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
    ),
  getApiInsurancesId: oc
    .route({ method: 'GET', path: '/api/insurances/{id}', tags: ['Clinical'] })
    .input(
      type({
        id: type('string').describe(''),
        payer_type: type('string').describe(''),
        'term?': type('string').describe(''),
      }),
    )
    .output(InsuranceSchema),
  getApiInventoryCategories: oc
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
    ),
  getApiInventoryCategoriesId: oc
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
    .output(InventoryCategorySchema),
  getApiInventoryVaccines: oc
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
    ),
  postApiInventoryVaccines: oc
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
    .output(InventoryVaccineSchema),
  getApiInventoryVaccinesId: oc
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
    .output(InventoryVaccineSchema),
  getApiLabDocuments: oc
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
    ),
  postApiLabDocuments: oc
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
    .output(LabOrderDocumentSchema),
  getApiLabDocumentsId: oc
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
    .output(LabOrderDocumentSchema),
  putApiLabDocumentsId: oc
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
    ),
  deleteApiLabDocumentsId: oc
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
    ),
  patchApiLabDocumentsId: oc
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
    ),
  getApiLabOrders: oc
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
    ),
  postApiLabOrders: oc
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
    .output(LabOrderSchema),
  getApiLabOrdersId: oc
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
    .output(LabOrderSchema),
  putApiLabOrdersId: oc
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
    ),
  deleteApiLabOrdersId: oc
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
    ),
  patchApiLabOrdersId: oc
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
    ),
  getApiLabOrdersSummary: oc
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
    ),
  getApiLabOrdersSummaryId: oc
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
    .output(LabOrderSchema),
  getApiLabResults: oc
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
    ),
  postApiLabResults: oc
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
    .output(LabResultSchema),
  getApiLabResultsId: oc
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
    .output(LabResultSchema),
  putApiLabResultsId: oc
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
    ),
  deleteApiLabResultsId: oc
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
    ),
  patchApiLabResultsId: oc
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
    ),
  getApiLabTests: oc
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
    ),
  postApiLabTests: oc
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
    .output(LabTestSchema),
  getApiLabTestsId: oc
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
    .output(LabTestSchema),
  putApiLabTestsId: oc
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
    ),
  deleteApiLabTestsId: oc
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
    ),
  patchApiLabTestsId: oc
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
    ),
  getApiLineItems: oc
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
    ),
  postApiLineItems: oc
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
    .output(BillingLineItemSchema),
  getApiLineItemsId: oc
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
    .output(BillingLineItemSchema),
  putApiLineItemsId: oc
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
    ),
  deleteApiLineItemsId: oc
    .route({
      method: 'DELETE',
      path: '/api/line_items/{id}',
      tags: ['Billing'],
      successStatus: 204,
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
    ),
  patchApiLineItemsId: oc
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
    ),
  getApiMedications: oc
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
    ),
  postApiMedications: oc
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
    .output(PatientDrugSchema),
  getApiMedicationsId: oc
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
    .output(PatientDrugSchema),
  putApiMedicationsId: oc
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
    ),
  patchApiMedicationsId: oc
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
    ),
  patchApiMedicationsIdAppendToPharmacyNote: oc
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
    ),
  getApiMessages: oc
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
    ),
  postApiMessages: oc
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
    .output(DoctorMessageSchema),
  getApiMessagesId: oc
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
    .output(DoctorMessageSchema),
  putApiMessagesId: oc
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
    ),
  deleteApiMessagesId: oc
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
    ),
  patchApiMessagesId: oc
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
    ),
  getApiOffices: oc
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
    ),
  getApiOfficesId: oc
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
    .output(OfficeSchema),
  putApiOfficesId: oc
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
    ),
  patchApiOfficesId: oc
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
    ),
  postApiOfficesIdAddExamRoom: oc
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
    .output(OfficeSchema),
  getApiPatientCommunications: oc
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
    ),
  postApiPatientCommunications: oc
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
    .output(PatientCommunicationSchema),
  getApiPatientCommunicationsId: oc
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
    .output(PatientCommunicationSchema),
  putApiPatientCommunicationsId: oc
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
    ),
  patchApiPatientCommunicationsId: oc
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
    ),
  getApiPatientFlagTypes: oc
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
    ),
  postApiPatientFlagTypes: oc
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
    .output(PatientFlagTypeSchema),
  getApiPatientFlagTypesId: oc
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
    .output(PatientFlagTypeSchema),
  putApiPatientFlagTypesId: oc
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
    ),
  patchApiPatientFlagTypesId: oc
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
    ),
  getApiPatientInterventions: oc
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
    ),
  postApiPatientInterventions: oc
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
    .output(PatientInterventionSchema),
  getApiPatientInterventionsId: oc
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
    .output(PatientInterventionSchema),
  putApiPatientInterventionsId: oc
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
    ),
  patchApiPatientInterventionsId: oc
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
    ),
  getApiPatientLabResults: oc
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
    ),
  postApiPatientLabResults: oc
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
    .output(PatientLabResultSetSchema),
  getApiPatientLabResultsId: oc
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
    .output(PatientLabResultSetSchema),
  putApiPatientLabResultsId: oc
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
    ),
  deleteApiPatientLabResultsId: oc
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
    ),
  patchApiPatientLabResultsId: oc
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
    ),
  getApiPatientMessages: oc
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
    ),
  postApiPatientMessages: oc
    .route({
      method: 'POST',
      path: '/api/patient_messages',
      tags: ['Clinical'],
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
    .output(PatientMessageSchema),
  getApiPatientMessagesId: oc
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
    .output(PatientMessageSchema),
  putApiPatientMessagesId: oc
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
    ),
  patchApiPatientMessagesId: oc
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
    ),
  getApiPatientPaymentLog: oc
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
    ),
  getApiPatientPaymentLogId: oc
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
    .output(CashPaymentLogSchema),
  getApiPatientPayments: oc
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
    ),
  postApiPatientPayments: oc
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
    .output(CashPaymentSchema),
  getApiPatientPaymentsId: oc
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
    .output(CashPaymentSchema),
  getApiPatientPhysicalExams: oc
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
    ),
  postApiPatientPhysicalExams: oc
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
    .output(PatientPhysicalExamSchema),
  getApiPatientPhysicalExamsId: oc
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
    .output(PatientPhysicalExamSchema),
  putApiPatientPhysicalExamsId: oc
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
    ),
  patchApiPatientPhysicalExamsId: oc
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
    ),
  getApiPatientRiskAssessments: oc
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
    ),
  postApiPatientRiskAssessments: oc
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
    .output(PatientRiskAssessmentSchema),
  getApiPatientRiskAssessmentsId: oc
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
    .output(PatientRiskAssessmentSchema),
  putApiPatientRiskAssessmentsId: oc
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
    ),
  patchApiPatientRiskAssessmentsId: oc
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
    ),
  getApiPatientVaccineRecords: oc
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
    ),
  postApiPatientVaccineRecords: oc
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
    .output(PatientVaccineRecordSchema),
  getApiPatientVaccineRecordsId: oc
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
    .output(PatientVaccineRecordSchema),
  putApiPatientVaccineRecordsId: oc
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
    ),
  patchApiPatientVaccineRecordsId: oc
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
    ),
  getApiPatients: oc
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
    ),
  postApiPatients: oc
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
    .output(PatientSchema),
  getApiPatientsId: oc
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
    .output(PatientSchema),
  putApiPatientsId: oc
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
    ),
  deleteApiPatientsId: oc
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
    ),
  patchApiPatientsId: oc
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
    ),
  getApiPatientsIdCcda: oc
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
    ),
  getApiPatientsIdOnpatientAccess: oc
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
    .output(PatientSchema),
  postApiPatientsIdOnpatientAccess: oc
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
    .output(PatientSchema),
  deleteApiPatientsIdOnpatientAccess: oc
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
    ),
  getApiPatientsIdQrda1: oc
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
    ),
  getApiPatientsSummary: oc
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
    ),
  postApiPatientsSummary: oc
    .route({
      method: 'POST',
      path: '/api/patients_summary',
      tags: ['Clinical'],
      successStatus: 201,
    })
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
    .output(PatientSchema),
  getApiPatientsSummaryId: oc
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
    .output(PatientSchema),
  putApiPatientsSummaryId: oc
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
    ),
  deleteApiPatientsSummaryId: oc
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
    ),
  patchApiPatientsSummaryId: oc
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
    ),
  getApiPrescriptionMessages: oc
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
    ),
  getApiPrescriptionMessagesId: oc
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
    .output(PrescriptionMessageSchema),
  getApiProblems: oc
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
    ),
  postApiProblems: oc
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
    .output(PatientProblemSchema),
  getApiProblemsId: oc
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
    .output(PatientProblemSchema),
  putApiProblemsId: oc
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
    ),
  patchApiProblemsId: oc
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
    ),
  getApiProcedures: oc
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
    ),
  getApiProceduresId: oc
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
    .output(BillingLineItemSchema),
  getApiReminderProfiles: oc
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
    ),
  postApiReminderProfiles: oc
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
    .output(ReminderProfileSchema),
  getApiReminderProfilesId: oc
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
    .output(ReminderProfileSchema),
  putApiReminderProfilesId: oc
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
    ),
  deleteApiReminderProfilesId: oc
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
    ),
  patchApiReminderProfilesId: oc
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
    ),
  getApiSublabs: oc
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
    ),
  postApiSublabs: oc
    .route({
      method: 'POST',
      path: '/api/sublabs',
      tags: ['Clinical'],
      description:
        'Create sub-vendors\n\n- When you get orders, submit them via `/api/lab_orders`, such that doctors can see them in drchrono.\n\n- When results come in, submit the result document PDF via `/api/lab_documents` and submit the results data via `/api/lab_results`\n\n- Update `/api/lab_orders` status\n',
      successStatus: 201,
    })
    .output(LabVendorLocationSchema),
  getApiSublabsId: oc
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
    .output(LabVendorLocationSchema),
  putApiSublabsId: oc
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
    ),
  deleteApiSublabsId: oc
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
    ),
  patchApiSublabsId: oc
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
    ),
  getApiTaskCategories: oc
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
    ),
  postApiTaskCategories: oc
    .route({
      method: 'POST',
      path: '/api/task_categories',
      tags: ['PracticeManagement'],
      description: 'Create a task category',
      successStatus: 201,
    })
    .input(type({ 'since?': type('string').describe('') }))
    .output(TaskCategorySchema),
  getApiTaskCategoriesId: oc
    .route({
      method: 'GET',
      path: '/api/task_categories/{id}',
      tags: ['PracticeManagement'],
      description: 'Retrieve an existing task category',
    })
    .input(type({ id: type('string').describe(''), 'since?': type('string').describe('') }))
    .output(TaskCategorySchema),
  putApiTaskCategoriesId: oc
    .route({
      method: 'PUT',
      path: '/api/task_categories/{id}',
      tags: ['PracticeManagement'],
      description: 'Update an existing task category',
      successStatus: 204,
    })
    .input(type({ id: type('string').describe(''), 'since?': type('string').describe('') })),
  patchApiTaskCategoriesId: oc
    .route({
      method: 'PATCH',
      path: '/api/task_categories/{id}',
      tags: ['PracticeManagement'],
      description: 'Update an existing task category',
      successStatus: 204,
    })
    .input(type({ id: type('string').describe(''), 'since?': type('string').describe('') })),
  getApiTaskNotes: oc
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
    ),
  postApiTaskNotes: oc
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
    .output(TaskNoteSchema),
  getApiTaskNotesId: oc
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
    .output(TaskNoteSchema),
  putApiTaskNotesId: oc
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
    ),
  patchApiTaskNotesId: oc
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
    ),
  getApiTaskStatuses: oc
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
    ),
  postApiTaskStatuses: oc
    .route({
      method: 'POST',
      path: '/api/task_statuses',
      tags: ['PracticeManagement'],
      description: 'Create a task status',
      successStatus: 201,
    })
    .input(type({ 'since?': type('string').describe('') }))
    .output(TaskStatusSchema),
  getApiTaskStatusesId: oc
    .route({
      method: 'GET',
      path: '/api/task_statuses/{id}',
      tags: ['PracticeManagement'],
      description: 'Retrieve an existing task status',
    })
    .input(type({ id: type('string').describe(''), 'since?': type('string').describe('') }))
    .output(TaskStatusSchema),
  putApiTaskStatusesId: oc
    .route({
      method: 'PUT',
      path: '/api/task_statuses/{id}',
      tags: ['PracticeManagement'],
      description: 'Update an existing task status',
      successStatus: 204,
    })
    .input(type({ id: type('string').describe(''), 'since?': type('string').describe('') })),
  patchApiTaskStatusesId: oc
    .route({
      method: 'PATCH',
      path: '/api/task_statuses/{id}',
      tags: ['PracticeManagement'],
      description: 'Update an existing task status',
      successStatus: 204,
    })
    .input(type({ id: type('string').describe(''), 'since?': type('string').describe('') })),
  getApiTaskTemplates: oc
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
    ),
  postApiTaskTemplates: oc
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
    .output(TaskTemplateSchema),
  getApiTaskTemplatesId: oc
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
    .output(TaskTemplateSchema),
  putApiTaskTemplatesId: oc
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
    ),
  patchApiTaskTemplatesId: oc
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
    ),
  getApiTasks: oc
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
    ),
  postApiTasks: oc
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
    .output(TaskSchema),
  getApiTasksId: oc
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
    .output(TaskSchema),
  putApiTasksId: oc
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
    ),
  patchApiTasksId: oc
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
    ),
  getApiTransactions: oc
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
    ),
  getApiTransactionsId: oc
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
    .output(LineItemTransactionSchema),
  getApiUserGroups: oc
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
    ),
  getApiUserGroupsId: oc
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
    .output(UserProfilesGroupSchema),
  getApiUsers: oc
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
    ),
  getApiUsersId: oc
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
    .output(UserProfileSchema),
}
