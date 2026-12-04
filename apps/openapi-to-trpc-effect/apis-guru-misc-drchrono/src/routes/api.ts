import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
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

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAllergies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(PatientAllergySchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAllergies: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientAllergySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAllergiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientAllergySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAllergiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAllergiesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAmendments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(PatientAmendmentSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAmendments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientAmendmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAmendmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientAmendmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAmendmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAmendmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAmendmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppointmentProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(AppointmentProfileSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAppointmentProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppointmentProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppointmentProfilesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppointmentProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAppointmentProfilesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAppointmentProfilesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAppointmentProfilesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppointmentTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          profile: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          office: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(AppointmentTemplateSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAppointmentTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profile: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          office: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppointmentTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppointmentTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          profile: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          office: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppointmentTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAppointmentTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          profile: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          office: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAppointmentTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          profile: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          office: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAppointmentTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          profile: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          office: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppointments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          office: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(AppointmentSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAppointments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          office: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppointmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppointmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          status: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          office: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AppointmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAppointmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          status: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          office: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAppointmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          status: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          office: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAppointmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          status: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          office: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillingProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(BillingProfileSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillingProfilesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillingProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCarePlans: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          plan_type: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(CarePlanSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCarePlansId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          plan_type: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CarePlanSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCareTeamMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(CareTeamMemberSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCareTeamMembersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CareTeamMemberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClaimBillingNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(ClaimBillingNotesSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClaimBillingNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClaimBillingNotesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClaimBillingNotesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClaimBillingNotesSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNoteFieldTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          clinical_note_template: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(SoapNoteLineItemFieldTypeSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNoteFieldTypesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          clinical_note_template: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SoapNoteLineItemFieldTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNoteFieldValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          clinical_note_field: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          clinical_note_template: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(SoapNoteLineItemFieldValueSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClinicalNoteFieldValues: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          clinical_note_field: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          clinical_note_template: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SoapNoteLineItemFieldValueSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNoteFieldValuesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          clinical_note_field: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          clinical_note_template: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SoapNoteLineItemFieldValueSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiClinicalNoteFieldValuesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          clinical_note_field: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          clinical_note_template: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiClinicalNoteFieldValuesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          clinical_note_field: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          clinical_note_template: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNoteTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(SoapNoteCustomReportSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNoteTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SoapNoteCustomReportSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          office: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(ClinicalNoteSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNotesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          office: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClinicalNoteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCommLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(PhoneCallLogSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCommLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PhoneCallLogSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCommLogsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PhoneCallLogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCommLogsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCommLogsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConsentForms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(ConsentFormSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConsentForms: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsentFormSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConsentFormsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConsentFormSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiConsentFormsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiConsentFormsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConsentFormsIdApplyToAppointment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConsentFormsIdUnapplyFromAppointment: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomAppointmentFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(CustomAppointmentFieldTypeSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCustomAppointmentFields: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomAppointmentFieldTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomAppointmentFieldsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomAppointmentFieldTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCustomAppointmentFieldsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCustomAppointmentFieldsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomDemographics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(CustomPatientFieldTypeSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCustomDemographics: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomPatientFieldTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomDemographicsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomPatientFieldTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCustomDemographicsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCustomDemographicsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomInsurancePlanNames: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          user: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(CustomInsurancePlanNameSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomInsurancePlanNamesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          user: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomInsurancePlanNameSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomVitals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(CustomVitalTypeSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomVitalsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomVitalTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDoctors: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(DoctorSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDoctorsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DoctorSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(ScannedClinicalDocumentSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScannedClinicalDocumentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDocumentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScannedClinicalDocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDocumentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDocumentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDocumentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEligibilityChecks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          appointment_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          query_date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          appointment_date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          query_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(CoverageSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEligibilityChecksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          appointment_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          query_date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          appointment_date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          query_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CoverageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(EOBObjectSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEobs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EOBObjectSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEobsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EOBObjectSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeeSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          code_type: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          payer_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(DoctorFeeScheduleSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeeSchedulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          code_type: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          payer_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DoctorFeeScheduleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImplantableDevices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          mu_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          mu_date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(ImplantableDeviceSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImplantableDevicesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          mu_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          mu_date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ImplantableDeviceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInsurances: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          payer_type: Schema.String.annotate({ description: '' }),
          term: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(InsuranceSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInsurancesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          payer_type: Schema.String.annotate({ description: '' }),
          term: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InsuranceSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInventoryCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(InventoryCategorySchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInventoryCategoriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InventoryCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInventoryVaccines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          cvx_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(InventoryVaccineSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInventoryVaccines: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          cvx_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InventoryVaccineSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInventoryVaccinesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          status: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          cvx_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InventoryVaccineSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(LabOrderDocumentSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLabDocuments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabOrderDocumentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabDocumentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabOrderDocumentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLabDocumentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLabDocumentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLabDocumentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(LabOrderSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLabOrders: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabOrderSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabOrdersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabOrderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLabOrdersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLabOrdersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLabOrdersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabOrdersSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(LabOrderSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabOrdersSummaryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabOrderSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          order: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(LabResultSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLabResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabResultsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          order: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabResultSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLabResultsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          order: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLabResultsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          order: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLabResultsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          order: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabTests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          order: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(LabTestSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLabTests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          order: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabTestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabTestsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          order: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabTestSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLabTestsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          order: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLabTestsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          order: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLabTestsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          order: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLineItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          posted_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          office: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          service_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(BillingLineItemSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLineItems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          posted_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          office: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          service_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillingLineItemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLineItemsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          posted_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          office: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          service_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillingLineItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLineItemsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          posted_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          office: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          service_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLineItemsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          posted_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          office: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          service_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLineItemsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          posted_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          office: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          service_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMedications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(PatientDrugSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMedications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientDrugSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMedicationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientDrugSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMedicationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMedicationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMedicationsIdAppendToPharmacyNote: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          responsible_user: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          updated_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          received_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          owner: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          type: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(DoctorMessageSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          responsible_user: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          updated_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          received_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          owner: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          type: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DoctorMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMessagesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          responsible_user: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          updated_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          received_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          owner: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          type: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DoctorMessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMessagesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          responsible_user: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          updated_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          received_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          owner: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          type: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMessagesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          responsible_user: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          updated_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          received_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          owner: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          type: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMessagesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          responsible_user: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          updated_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          received_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          owner: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          type: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOffices: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(OfficeSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOfficesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OfficeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiOfficesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiOfficesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOfficesIdAddExamRoom: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OfficeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientCommunications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(PatientCommunicationSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientCommunications: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientCommunicationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientCommunicationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientCommunicationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientCommunicationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientCommunicationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientFlagTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(PatientFlagTypeSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientFlagTypes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientFlagTypeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientFlagTypesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientFlagTypeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientFlagTypesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientFlagTypesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientInterventions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(PatientInterventionSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientInterventions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientInterventionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientInterventionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientInterventionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientInterventionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientInterventionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientLabResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          ordering_doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(PatientLabResultSetSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientLabResults: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ordering_doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientLabResultSetSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientLabResultsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          ordering_doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientLabResultSetSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientLabResultsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          ordering_doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPatientLabResultsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          ordering_doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientLabResultsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          ordering_doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(PatientMessageSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientMessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientMessagesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientMessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientMessagesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientMessagesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientPaymentLog: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          office: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(CashPaymentLogSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientPaymentLogId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          office: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CashPaymentLogSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientPayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(CashPaymentSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientPayments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CashPaymentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientPaymentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CashPaymentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientPhysicalExams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(PatientPhysicalExamSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientPhysicalExams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientPhysicalExamSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientPhysicalExamsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientPhysicalExamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientPhysicalExamsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientPhysicalExamsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientRiskAssessments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(PatientRiskAssessmentSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientRiskAssessments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientRiskAssessmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientRiskAssessmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientRiskAssessmentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientRiskAssessmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientRiskAssessmentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientVaccineRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          cvx_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(PatientVaccineRecordSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientVaccineRecords: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cvx_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientVaccineRecordSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientVaccineRecordsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          cvx_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientVaccineRecordSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientVaccineRecordsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          cvx_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientVaccineRecordsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          cvx_code: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          preferred_language: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          race: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          chart_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          ethnicity: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(PatientSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatients: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          preferred_language: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          race: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          chart_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          ethnicity: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          preferred_language: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          race: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          chart_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          ethnicity: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          preferred_language: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          race: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          chart_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          ethnicity: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPatientsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          preferred_language: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          race: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          chart_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          ethnicity: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          preferred_language: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          race: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          chart_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          ethnicity: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientsIdCcda: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          preferred_language: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          race: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          chart_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          ethnicity: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientsIdOnpatientAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          preferred_language: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          race: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          chart_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          ethnicity: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientsIdOnpatientAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          preferred_language: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          race: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          chart_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          ethnicity: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPatientsIdOnpatientAccess: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          preferred_language: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          race: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          chart_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          ethnicity: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientsIdQrda1: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          preferred_language: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          race: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          chart_id: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          email: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          ethnicity: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientsSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(PatientSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientsSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientsSummaryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientsSummaryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPatientsSummaryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientsSummaryId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          first_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          last_name: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          gender: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          date_of_birth: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrescriptionMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          parent_message: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(PrescriptionMessageSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrescriptionMessagesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          parent_message: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PrescriptionMessageSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProblems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(PatientProblemSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProblems: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientProblemSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProblemsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PatientProblemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiProblemsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiProblemsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProcedures: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          mu_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          mu_date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          service_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(BillingLineItemSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProceduresId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          mu_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          patient: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          mu_date_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          service_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BillingLineItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReminderProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(ReminderProfileSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReminderProfiles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReminderProfileSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReminderProfilesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReminderProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiReminderProfilesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReminderProfilesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiReminderProfilesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSublabs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(LabVendorLocationSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSublabs: t.procedure
    .output(Schema.toStandardSchemaV1(LabVendorLocationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSublabsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'A unique integer value identifying this lab vendor location.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabVendorLocationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiSublabsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'A unique integer value identifying this lab vendor location.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSublabsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'A unique integer value identifying this lab vendor location.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSublabsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'A unique integer value identifying this lab vendor location.',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(TaskCategorySchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTaskCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ since: Schema.optionalKey(Schema.String.annotate({ description: '' })) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskCategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskCategoriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskCategorySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTaskCategoriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTaskCategoriesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          task: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(TaskNoteSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTaskNotes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          task: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskNoteSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskNotesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          task: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskNoteSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTaskNotesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          task: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTaskNotesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          task: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(TaskStatusSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTaskStatuses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ since: Schema.optionalKey(Schema.String.annotate({ description: '' })) }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskStatusesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTaskStatusesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTaskStatusesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          assignee_user: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          status: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          assignee_group: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          category: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(TaskTemplateSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTaskTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          assignee_user: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          status: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          assignee_group: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          category: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskTemplateSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          assignee_user: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          status: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          assignee_group: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          category: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskTemplateSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTaskTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          assignee_user: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          status: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          assignee_group: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          category: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTaskTemplatesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          assignee_user: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          status: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          assignee_group: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          category: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          status: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          category: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          due_at_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          due_at_unknown: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          due_at_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          assignee_user: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          assignee_group: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          due_at_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(TaskSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          status: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          category: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          due_at_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          due_at_unknown: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          due_at_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          assignee_user: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          assignee_group: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          due_at_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          status: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          category: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          due_at_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          due_at_unknown: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          due_at_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          assignee_user: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          assignee_group: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          due_at_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TaskSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTasksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          status: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          category: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          due_at_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          due_at_unknown: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          due_at_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          assignee_user: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          assignee_group: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          due_at_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTasksId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          status: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          category: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          due_at_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          due_at_unknown: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          due_at_since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          assignee_user: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          assignee_group: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          due_at_range: Schema.optionalKey(Schema.String.annotate({ description: '' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransactions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          line_item: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          posted_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(LineItemTransactionSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransactionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          line_item: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          posted_date: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          appointment: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
          since: Schema.optionalKey(Schema.String.annotate({ description: '' })),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LineItemTransactionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(UserProfilesGroupSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserGroupsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserProfilesGroupSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          cursor: Schema.optionalKey(
            Schema.String.annotate({ description: 'The pagination cursor value.' }),
          ),
          page_size: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of results to return per page.',
            }),
          ),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(UserProfileSchema).annotate({ description: 'result data' }),
          ),
          next: Schema.optionalKey(Schema.String.annotate({ description: 'Next Paginated page' })),
          previous: Schema.optionalKey(
            Schema.String.annotate({ description: 'Previous paginated page' }),
          ),
        }).annotate({ description: 'Paginated Result' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String.annotate({ description: '' }),
          doctor: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ description: '' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserProfileSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
