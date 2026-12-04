import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiAllergies: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAllergies: t.procedure
    .input(
      z.object({
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PatientAllergySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAllergiesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PatientAllergySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAllergiesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAllergiesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAmendments: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        appointment: z.int().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(PatientAmendmentSchema)
            .meta({ description: 'result data' })
            .exactOptional(),
          next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
          previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
        })
        .meta({ description: 'Paginated Result' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAmendments: t.procedure
    .input(
      z.object({
        appointment: z.int().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PatientAmendmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAmendmentsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        appointment: z.int().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PatientAmendmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAmendmentsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        appointment: z.int().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAmendmentsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        appointment: z.int().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAmendmentsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        appointment: z.int().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppointmentProfiles: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAppointmentProfiles: t.procedure
    .input(z.object({ doctor: z.int().meta({ description: '' }).exactOptional() }))
    .output(AppointmentProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppointmentProfilesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(AppointmentProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAppointmentProfilesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAppointmentProfilesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAppointmentProfilesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppointmentTemplates: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        profile: z.int().meta({ description: '' }).exactOptional(),
        office: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAppointmentTemplates: t.procedure
    .input(
      z.object({
        profile: z.int().meta({ description: '' }).exactOptional(),
        office: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(AppointmentTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppointmentTemplatesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        profile: z.int().meta({ description: '' }).exactOptional(),
        office: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(AppointmentTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAppointmentTemplatesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        profile: z.int().meta({ description: '' }).exactOptional(),
        office: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAppointmentTemplatesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        profile: z.int().meta({ description: '' }).exactOptional(),
        office: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAppointmentTemplatesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        profile: z.int().meta({ description: '' }).exactOptional(),
        office: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppointments: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        status: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        office: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAppointments: t.procedure
    .input(
      z.object({
        status: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        office: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_range: z.string().meta({ description: '' }).exactOptional(),
        date: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(AppointmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppointmentsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        status: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        office: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_range: z.string().meta({ description: '' }).exactOptional(),
        date: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(AppointmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAppointmentsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        status: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        office: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_range: z.string().meta({ description: '' }).exactOptional(),
        date: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAppointmentsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        status: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        office: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_range: z.string().meta({ description: '' }).exactOptional(),
        date: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAppointmentsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        status: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        office: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_range: z.string().meta({ description: '' }).exactOptional(),
        date: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillingProfiles: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillingProfilesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(BillingProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCarePlans: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        plan_type: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCarePlansId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        plan_type: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(CarePlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCareTeamMembers: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        appointment: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCareTeamMembersId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        appointment: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(CareTeamMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClaimBillingNotes: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        appointment: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(ClaimBillingNotesSchema)
            .meta({ description: 'result data' })
            .exactOptional(),
          next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
          previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
        })
        .meta({ description: 'Paginated Result' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClaimBillingNotes: t.procedure
    .input(
      z.object({
        appointment: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(ClaimBillingNotesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClaimBillingNotesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        appointment: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(ClaimBillingNotesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNoteFieldTypes: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        clinical_note_template: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNoteFieldTypesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        clinical_note_template: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(SoapNoteLineItemFieldTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNoteFieldValues: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        clinical_note_field: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        appointment: z.int().meta({ description: '' }).exactOptional(),
        clinical_note_template: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClinicalNoteFieldValues: t.procedure
    .input(
      z.object({
        clinical_note_field: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        appointment: z.int().meta({ description: '' }).exactOptional(),
        clinical_note_template: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(SoapNoteLineItemFieldValueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNoteFieldValuesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        clinical_note_field: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        appointment: z.int().meta({ description: '' }).exactOptional(),
        clinical_note_template: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(SoapNoteLineItemFieldValueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiClinicalNoteFieldValuesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        clinical_note_field: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        appointment: z.int().meta({ description: '' }).exactOptional(),
        clinical_note_template: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiClinicalNoteFieldValuesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        clinical_note_field: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        appointment: z.int().meta({ description: '' }).exactOptional(),
        clinical_note_template: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNoteTemplates: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNoteTemplatesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(SoapNoteCustomReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNotes: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        office: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNotesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        office: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_range: z.string().meta({ description: '' }).exactOptional(),
        date: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(ClinicalNoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCommLogs: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCommLogs: t.procedure
    .input(
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PhoneCallLogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCommLogsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PhoneCallLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCommLogsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCommLogsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConsentForms: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConsentForms: t.procedure
    .input(z.object({ doctor: z.int().meta({ description: '' }).exactOptional() }))
    .output(ConsentFormSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConsentFormsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(ConsentFormSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiConsentFormsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiConsentFormsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConsentFormsIdApplyToAppointment: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConsentFormsIdUnapplyFromAppointment: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomAppointmentFields: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCustomAppointmentFields: t.procedure
    .input(z.object({ doctor: z.int().meta({ description: '' }).exactOptional() }))
    .output(CustomAppointmentFieldTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomAppointmentFieldsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(CustomAppointmentFieldTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCustomAppointmentFieldsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCustomAppointmentFieldsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomDemographics: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCustomDemographics: t.procedure
    .input(z.object({ doctor: z.int().meta({ description: '' }).exactOptional() }))
    .output(CustomPatientFieldTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomDemographicsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(CustomPatientFieldTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCustomDemographicsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCustomDemographicsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomInsurancePlanNames: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        user: z.int().meta({ description: '' }).exactOptional(),
        name: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomInsurancePlanNamesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
        user: z.int().meta({ description: '' }).exactOptional(),
        name: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(CustomInsurancePlanNameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomVitals: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomVitalsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(CustomVitalTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDoctors: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDoctorsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(DoctorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDocuments: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDocuments: t.procedure
    .input(
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(ScannedClinicalDocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDocumentsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(ScannedClinicalDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDocumentsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDocumentsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDocumentsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEligibilityChecks: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        appointment: z.int().meta({ description: '' }).exactOptional(),
        appointment_date: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        query_date_range: z.string().meta({ description: '' }).exactOptional(),
        appointment_date_range: z.string().meta({ description: '' }).exactOptional(),
        query_date: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEligibilityChecksId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        appointment: z.int().meta({ description: '' }).exactOptional(),
        appointment_date: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        query_date_range: z.string().meta({ description: '' }).exactOptional(),
        appointment_date_range: z.string().meta({ description: '' }).exactOptional(),
        query_date: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(CoverageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEobs: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEobs: t.procedure
    .input(z.object({ doctor: z.int().meta({ description: '' }).exactOptional() }))
    .output(EOBObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEobsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(EOBObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeeSchedules: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        code: z.string().meta({ description: '' }).exactOptional(),
        code_type: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        payer_id: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(DoctorFeeScheduleSchema)
            .meta({ description: 'result data' })
            .exactOptional(),
          next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
          previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
        })
        .meta({ description: 'Paginated Result' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeeSchedulesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        code: z.string().meta({ description: '' }).exactOptional(),
        code_type: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        payer_id: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(DoctorFeeScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImplantableDevices: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        mu_date: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        mu_date_range: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(ImplantableDeviceSchema)
            .meta({ description: 'result data' })
            .exactOptional(),
          next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
          previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
        })
        .meta({ description: 'Paginated Result' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImplantableDevicesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        mu_date: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        mu_date_range: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(ImplantableDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInsurances: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInsurancesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        payer_type: z.string().meta({ description: '' }),
        term: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(InsuranceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInventoryCategories: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(InventoryCategorySchema)
            .meta({ description: 'result data' })
            .exactOptional(),
          next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
          previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
        })
        .meta({ description: 'Paginated Result' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInventoryCategoriesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(InventoryCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInventoryVaccines: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        status: z.string().meta({ description: '' }).exactOptional(),
        cvx_code: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(InventoryVaccineSchema)
            .meta({ description: 'result data' })
            .exactOptional(),
          next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
          previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
        })
        .meta({ description: 'Paginated Result' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInventoryVaccines: t.procedure
    .input(
      z.object({
        status: z.string().meta({ description: '' }).exactOptional(),
        cvx_code: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(InventoryVaccineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInventoryVaccinesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        status: z.string().meta({ description: '' }).exactOptional(),
        cvx_code: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(InventoryVaccineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabDocuments: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(LabOrderDocumentSchema)
            .meta({ description: 'result data' })
            .exactOptional(),
          next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
          previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
        })
        .meta({ description: 'Paginated Result' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLabDocuments: t.procedure
    .input(
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(LabOrderDocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabDocumentsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(LabOrderDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLabDocumentsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLabDocumentsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLabDocumentsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabOrders: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLabOrders: t.procedure
    .input(
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(LabOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabOrdersId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(LabOrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLabOrdersId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLabOrdersId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLabOrdersId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabOrdersSummary: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabOrdersSummaryId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(LabOrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabResults: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        order: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLabResults: t.procedure
    .input(
      z.object({
        order: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(LabResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabResultsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        order: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(LabResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLabResultsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        order: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLabResultsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        order: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLabResultsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        order: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabTests: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        order: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLabTests: t.procedure
    .input(
      z.object({
        order: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(LabTestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabTestsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        order: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(LabTestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLabTestsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        order: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLabTestsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        order: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLabTestsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        order: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLineItems: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        posted_date: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        office: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        appointment: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLineItems: t.procedure
    .input(
      z.object({
        posted_date: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        office: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        appointment: z.int().meta({ description: '' }).exactOptional(),
        service_date: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(BillingLineItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLineItemsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        posted_date: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        office: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        appointment: z.int().meta({ description: '' }).exactOptional(),
        service_date: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(BillingLineItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLineItemsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        posted_date: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        office: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        appointment: z.int().meta({ description: '' }).exactOptional(),
        service_date: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLineItemsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        posted_date: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        office: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        appointment: z.int().meta({ description: '' }).exactOptional(),
        service_date: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLineItemsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        posted_date: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        office: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        appointment: z.int().meta({ description: '' }).exactOptional(),
        service_date: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMedications: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMedications: t.procedure
    .input(
      z.object({
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PatientDrugSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMedicationsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PatientDrugSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMedicationsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMedicationsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMedicationsIdAppendToPharmacyNote: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMessages: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        responsible_user: z.int().meta({ description: '' }).exactOptional(),
        updated_since: z.string().meta({ description: '' }).exactOptional(),
        received_since: z.string().meta({ description: '' }).exactOptional(),
        owner: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMessages: t.procedure
    .input(
      z.object({
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        responsible_user: z.int().meta({ description: '' }).exactOptional(),
        updated_since: z.string().meta({ description: '' }).exactOptional(),
        received_since: z.string().meta({ description: '' }).exactOptional(),
        owner: z.int().meta({ description: '' }).exactOptional(),
        type: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(DoctorMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMessagesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        responsible_user: z.int().meta({ description: '' }).exactOptional(),
        updated_since: z.string().meta({ description: '' }).exactOptional(),
        received_since: z.string().meta({ description: '' }).exactOptional(),
        owner: z.int().meta({ description: '' }).exactOptional(),
        type: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(DoctorMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMessagesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        responsible_user: z.int().meta({ description: '' }).exactOptional(),
        updated_since: z.string().meta({ description: '' }).exactOptional(),
        received_since: z.string().meta({ description: '' }).exactOptional(),
        owner: z.int().meta({ description: '' }).exactOptional(),
        type: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMessagesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        responsible_user: z.int().meta({ description: '' }).exactOptional(),
        updated_since: z.string().meta({ description: '' }).exactOptional(),
        received_since: z.string().meta({ description: '' }).exactOptional(),
        owner: z.int().meta({ description: '' }).exactOptional(),
        type: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMessagesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        responsible_user: z.int().meta({ description: '' }).exactOptional(),
        updated_since: z.string().meta({ description: '' }).exactOptional(),
        received_since: z.string().meta({ description: '' }).exactOptional(),
        owner: z.int().meta({ description: '' }).exactOptional(),
        type: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOffices: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOfficesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(OfficeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiOfficesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiOfficesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOfficesIdAddExamRoom: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(OfficeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientCommunications: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientCommunications: t.procedure
    .input(
      z.object({
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PatientCommunicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientCommunicationsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PatientCommunicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientCommunicationsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientCommunicationsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientFlagTypes: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientFlagTypes: t.procedure
    .input(z.object({ doctor: z.int().meta({ description: '' }).exactOptional() }))
    .output(PatientFlagTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientFlagTypesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PatientFlagTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientFlagTypesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientFlagTypesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientInterventions: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientInterventions: t.procedure
    .input(
      z.object({
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PatientInterventionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientInterventionsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PatientInterventionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientInterventionsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientInterventionsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientLabResults: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        ordering_doctor: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientLabResults: t.procedure
    .input(
      z.object({
        ordering_doctor: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PatientLabResultSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientLabResultsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        ordering_doctor: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PatientLabResultSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientLabResultsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        ordering_doctor: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPatientLabResultsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        ordering_doctor: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientLabResultsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        ordering_doctor: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientMessages: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientMessages: t.procedure
    .input(
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PatientMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientMessagesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PatientMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientMessagesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientMessagesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientPaymentLog: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        office: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientPaymentLogId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
        office: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(CashPaymentLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientPayments: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientPayments: t.procedure
    .input(
      z.object({
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(CashPaymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientPaymentsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(CashPaymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientPhysicalExams: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientPhysicalExams: t.procedure
    .input(
      z.object({
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PatientPhysicalExamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientPhysicalExamsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PatientPhysicalExamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientPhysicalExamsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientPhysicalExamsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientRiskAssessments: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientRiskAssessments: t.procedure
    .input(
      z.object({
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PatientRiskAssessmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientRiskAssessmentsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PatientRiskAssessmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientRiskAssessmentsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientRiskAssessmentsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientVaccineRecords: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        cvx_code: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientVaccineRecords: t.procedure
    .input(
      z.object({
        cvx_code: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PatientVaccineRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientVaccineRecordsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        cvx_code: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PatientVaccineRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientVaccineRecordsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        cvx_code: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientVaccineRecordsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        cvx_code: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatients: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        preferred_language: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatients: t.procedure
    .input(
      z.object({
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        preferred_language: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        preferred_language: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        preferred_language: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
        race: z.string().meta({ description: '' }).exactOptional(),
        chart_id: z.string().meta({ description: '' }).exactOptional(),
        email: z.string().meta({ description: '' }).exactOptional(),
        ethnicity: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPatientsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        preferred_language: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
        race: z.string().meta({ description: '' }).exactOptional(),
        chart_id: z.string().meta({ description: '' }).exactOptional(),
        email: z.string().meta({ description: '' }).exactOptional(),
        ethnicity: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        preferred_language: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
        race: z.string().meta({ description: '' }).exactOptional(),
        chart_id: z.string().meta({ description: '' }).exactOptional(),
        email: z.string().meta({ description: '' }).exactOptional(),
        ethnicity: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientsIdCcda: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        preferred_language: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
        race: z.string().meta({ description: '' }).exactOptional(),
        chart_id: z.string().meta({ description: '' }).exactOptional(),
        email: z.string().meta({ description: '' }).exactOptional(),
        ethnicity: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientsIdOnpatientAccess: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        preferred_language: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientsIdOnpatientAccess: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        preferred_language: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPatientsIdOnpatientAccess: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        preferred_language: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
        race: z.string().meta({ description: '' }).exactOptional(),
        chart_id: z.string().meta({ description: '' }).exactOptional(),
        email: z.string().meta({ description: '' }).exactOptional(),
        ethnicity: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientsIdQrda1: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        preferred_language: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
        race: z.string().meta({ description: '' }).exactOptional(),
        chart_id: z.string().meta({ description: '' }).exactOptional(),
        email: z.string().meta({ description: '' }).exactOptional(),
        ethnicity: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientsSummary: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientsSummary: t.procedure
    .input(
      z.object({
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PatientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientsSummaryId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PatientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientsSummaryId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPatientsSummaryId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientsSummaryId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        first_name: z.string().meta({ description: '' }).exactOptional(),
        last_name: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        gender: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        date_of_birth: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrescriptionMessages: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        parent_message: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrescriptionMessagesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        parent_message: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PrescriptionMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProblems: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProblems: t.procedure
    .input(
      z.object({
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PatientProblemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProblemsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(PatientProblemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiProblemsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiProblemsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProcedures: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        mu_date: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        mu_date_range: z.string().meta({ description: '' }).exactOptional(),
        appointment: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProceduresId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        mu_date: z.string().meta({ description: '' }).exactOptional(),
        patient: z.int().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
        mu_date_range: z.string().meta({ description: '' }).exactOptional(),
        appointment: z.int().meta({ description: '' }).exactOptional(),
        service_date: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(BillingLineItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReminderProfiles: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReminderProfiles: t.procedure
    .input(z.object({ doctor: z.int().meta({ description: '' }).exactOptional() }))
    .output(ReminderProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReminderProfilesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(ReminderProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiReminderProfilesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReminderProfilesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiReminderProfilesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSublabs: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(LabVendorLocationSchema)
            .meta({ description: 'result data' })
            .exactOptional(),
          next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
          previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
        })
        .meta({ description: 'Paginated Result' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSublabs: t.procedure.output(LabVendorLocationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSublabsId: t.procedure
    .input(
      z.object({
        id: z
          .int()
          .meta({ description: 'A unique integer value identifying this lab vendor location.' }),
      }),
    )
    .output(LabVendorLocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiSublabsId: t.procedure
    .input(
      z.object({
        id: z
          .int()
          .meta({ description: 'A unique integer value identifying this lab vendor location.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSublabsId: t.procedure
    .input(
      z.object({
        id: z
          .int()
          .meta({ description: 'A unique integer value identifying this lab vendor location.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSublabsId: t.procedure
    .input(
      z.object({
        id: z
          .int()
          .meta({ description: 'A unique integer value identifying this lab vendor location.' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskCategories: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTaskCategories: t.procedure
    .input(z.object({ since: z.string().meta({ description: '' }).exactOptional() }))
    .output(TaskCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskCategoriesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(TaskCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTaskCategoriesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTaskCategoriesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskNotes: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        task: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTaskNotes: t.procedure
    .input(
      z.object({
        task: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(TaskNoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskNotesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        task: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(TaskNoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTaskNotesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        task: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTaskNotesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        task: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskStatuses: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTaskStatuses: t.procedure
    .input(z.object({ since: z.string().meta({ description: '' }).exactOptional() }))
    .output(TaskStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskStatusesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(TaskStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTaskStatusesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTaskStatusesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        since: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskTemplates: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        assignee_user: z.int().meta({ description: '' }).exactOptional(),
        status: z.int().meta({ description: '' }).exactOptional(),
        assignee_group: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        category: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTaskTemplates: t.procedure
    .input(
      z.object({
        assignee_user: z.int().meta({ description: '' }).exactOptional(),
        status: z.int().meta({ description: '' }).exactOptional(),
        assignee_group: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        category: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(TaskTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskTemplatesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        assignee_user: z.int().meta({ description: '' }).exactOptional(),
        status: z.int().meta({ description: '' }).exactOptional(),
        assignee_group: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        category: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(TaskTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTaskTemplatesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        assignee_user: z.int().meta({ description: '' }).exactOptional(),
        status: z.int().meta({ description: '' }).exactOptional(),
        assignee_group: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        category: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTaskTemplatesId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        assignee_user: z.int().meta({ description: '' }).exactOptional(),
        status: z.int().meta({ description: '' }).exactOptional(),
        assignee_group: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        category: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasks: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        status: z.int().meta({ description: '' }).exactOptional(),
        category: z.int().meta({ description: '' }).exactOptional(),
        due_at_date: z.string().meta({ description: '' }).exactOptional(),
        due_at_unknown: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        due_at_since: z.string().meta({ description: '' }).exactOptional(),
        assignee_user: z.int().meta({ description: '' }).exactOptional(),
        assignee_group: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasks: t.procedure
    .input(
      z.object({
        status: z.int().meta({ description: '' }).exactOptional(),
        category: z.int().meta({ description: '' }).exactOptional(),
        due_at_date: z.string().meta({ description: '' }).exactOptional(),
        due_at_unknown: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        due_at_since: z.string().meta({ description: '' }).exactOptional(),
        assignee_user: z.int().meta({ description: '' }).exactOptional(),
        assignee_group: z.int().meta({ description: '' }).exactOptional(),
        due_at_range: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        status: z.int().meta({ description: '' }).exactOptional(),
        category: z.int().meta({ description: '' }).exactOptional(),
        due_at_date: z.string().meta({ description: '' }).exactOptional(),
        due_at_unknown: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        due_at_since: z.string().meta({ description: '' }).exactOptional(),
        assignee_user: z.int().meta({ description: '' }).exactOptional(),
        assignee_group: z.int().meta({ description: '' }).exactOptional(),
        due_at_range: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(TaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTasksId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        status: z.int().meta({ description: '' }).exactOptional(),
        category: z.int().meta({ description: '' }).exactOptional(),
        due_at_date: z.string().meta({ description: '' }).exactOptional(),
        due_at_unknown: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        due_at_since: z.string().meta({ description: '' }).exactOptional(),
        assignee_user: z.int().meta({ description: '' }).exactOptional(),
        assignee_group: z.int().meta({ description: '' }).exactOptional(),
        due_at_range: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTasksId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        status: z.int().meta({ description: '' }).exactOptional(),
        category: z.int().meta({ description: '' }).exactOptional(),
        due_at_date: z.string().meta({ description: '' }).exactOptional(),
        due_at_unknown: z.string().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        due_at_since: z.string().meta({ description: '' }).exactOptional(),
        assignee_user: z.int().meta({ description: '' }).exactOptional(),
        assignee_group: z.int().meta({ description: '' }).exactOptional(),
        due_at_range: z.string().meta({ description: '' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransactions: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        line_item: z.int().meta({ description: '' }).exactOptional(),
        posted_date: z.string().meta({ description: '' }).exactOptional(),
        appointment: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransactionsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        line_item: z.int().meta({ description: '' }).exactOptional(),
        posted_date: z.string().meta({ description: '' }).exactOptional(),
        appointment: z.int().meta({ description: '' }).exactOptional(),
        since: z.string().meta({ description: '' }).exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(LineItemTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserGroups: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(
      z
        .object({
          data: z
            .array(UserProfilesGroupSchema)
            .meta({ description: 'result data' })
            .exactOptional(),
          next: z.string().meta({ description: 'Next Paginated page' }).exactOptional(),
          previous: z.string().meta({ description: 'Previous paginated page' }).exactOptional(),
        })
        .meta({ description: 'Paginated Result' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserGroupsId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(UserProfilesGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsers: t.procedure
    .input(
      z.object({
        cursor: z.string().meta({ description: 'The pagination cursor value.' }).exactOptional(),
        page_size: z
          .int()
          .meta({ description: 'Number of results to return per page.' })
          .exactOptional(),
        doctor: z.int().meta({ description: '' }).exactOptional(),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersId: t.procedure
    .input(
      z.object({
        id: z.string().meta({ description: '' }),
        doctor: z.int().meta({ description: '' }).exactOptional(),
      }),
    )
    .output(UserProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
