import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(PatientAllergySchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAllergies: t.procedure
    .input(
      v.partial(
        v.object({
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(PatientAllergySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAllergiesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(PatientAllergySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAllergiesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAllergiesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAmendments: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          appointment: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(PatientAmendmentSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAmendments: t.procedure
    .input(
      v.partial(
        v.object({
          appointment: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(PatientAmendmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAmendmentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        appointment: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(PatientAmendmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAmendmentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        appointment: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAmendmentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        appointment: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAmendmentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        appointment: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppointmentProfiles: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(AppointmentProfileSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAppointmentProfiles: t.procedure
    .input(
      v.partial(v.object({ doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')) })),
    )
    .output(AppointmentProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppointmentProfilesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(AppointmentProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAppointmentProfilesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAppointmentProfilesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAppointmentProfilesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppointmentTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          profile: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          office: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(AppointmentTemplateSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAppointmentTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          profile: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          office: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(AppointmentTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppointmentTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        profile: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        office: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(AppointmentTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAppointmentTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        profile: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        office: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAppointmentTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        profile: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        office: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAppointmentTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        profile: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        office: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppointments: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          status: v.pipe(v.string(), v.description('')),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          office: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          date_range: v.pipe(v.string(), v.description('')),
          date: v.pipe(v.string(), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(AppointmentSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiAppointments: t.procedure
    .input(
      v.partial(
        v.object({
          status: v.pipe(v.string(), v.description('')),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          office: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          date_range: v.pipe(v.string(), v.description('')),
          date: v.pipe(v.string(), v.description('')),
        }),
      ),
    )
    .output(AppointmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiAppointmentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        status: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        office: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        date_range: v.optional(v.pipe(v.string(), v.description(''))),
        date: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .output(AppointmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiAppointmentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        status: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        office: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        date_range: v.optional(v.pipe(v.string(), v.description(''))),
        date: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiAppointmentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        status: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        office: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        date_range: v.optional(v.pipe(v.string(), v.description(''))),
        date: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiAppointmentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        status: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        office: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        date_range: v.optional(v.pipe(v.string(), v.description(''))),
        date: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillingProfiles: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(BillingProfileSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiBillingProfilesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(BillingProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCarePlans: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          plan_type: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(CarePlanSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCarePlansId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        plan_type: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(CarePlanSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCareTeamMembers: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          appointment: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(CareTeamMemberSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCareTeamMembersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        appointment: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(CareTeamMemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClaimBillingNotes: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          appointment: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(ClaimBillingNotesSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClaimBillingNotes: t.procedure
    .input(
      v.partial(
        v.object({
          appointment: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(ClaimBillingNotesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClaimBillingNotesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        appointment: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(ClaimBillingNotesSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNoteFieldTypes: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          clinical_note_template: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(SoapNoteLineItemFieldTypeSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNoteFieldTypesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        clinical_note_template: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        ),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(SoapNoteLineItemFieldTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNoteFieldValues: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          clinical_note_field: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          appointment: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          clinical_note_template: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(SoapNoteLineItemFieldValueSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiClinicalNoteFieldValues: t.procedure
    .input(
      v.partial(
        v.object({
          clinical_note_field: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          appointment: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          clinical_note_template: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(SoapNoteLineItemFieldValueSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNoteFieldValuesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        clinical_note_field: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        appointment: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        clinical_note_template: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        ),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(SoapNoteLineItemFieldValueSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiClinicalNoteFieldValuesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        clinical_note_field: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        appointment: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        clinical_note_template: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        ),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiClinicalNoteFieldValuesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        clinical_note_field: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        appointment: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        clinical_note_template: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        ),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNoteTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(SoapNoteCustomReportSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNoteTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(SoapNoteCustomReportSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNotes: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          office: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          date_range: v.pipe(v.string(), v.description('')),
          date: v.pipe(v.string(), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(ClinicalNoteSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiClinicalNotesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        office: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        date_range: v.optional(v.pipe(v.string(), v.description(''))),
        date: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .output(ClinicalNoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCommLogs: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(PhoneCallLogSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCommLogs: t.procedure
    .input(
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(PhoneCallLogSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCommLogsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(PhoneCallLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCommLogsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCommLogsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConsentForms: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(ConsentFormSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConsentForms: t.procedure
    .input(
      v.partial(v.object({ doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')) })),
    )
    .output(ConsentFormSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiConsentFormsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(ConsentFormSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiConsentFormsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiConsentFormsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConsentFormsIdApplyToAppointment: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiConsentFormsIdUnapplyFromAppointment: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomAppointmentFields: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(CustomAppointmentFieldTypeSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCustomAppointmentFields: t.procedure
    .input(
      v.partial(v.object({ doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')) })),
    )
    .output(CustomAppointmentFieldTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomAppointmentFieldsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(CustomAppointmentFieldTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCustomAppointmentFieldsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCustomAppointmentFieldsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomDemographics: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(CustomPatientFieldTypeSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiCustomDemographics: t.procedure
    .input(
      v.partial(v.object({ doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')) })),
    )
    .output(CustomPatientFieldTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomDemographicsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(CustomPatientFieldTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiCustomDemographicsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiCustomDemographicsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomInsurancePlanNames: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          since: v.pipe(v.string(), v.description('')),
          user: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          name: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(CustomInsurancePlanNameSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomInsurancePlanNamesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        user: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        name: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(CustomInsurancePlanNameSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomVitals: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(CustomVitalTypeSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiCustomVitalsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(CustomVitalTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDoctors: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(DoctorSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDoctorsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(DoctorSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDocuments: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(ScannedClinicalDocumentSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiDocuments: t.procedure
    .input(
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(ScannedClinicalDocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiDocumentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(ScannedClinicalDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiDocumentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiDocumentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiDocumentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEligibilityChecks: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          appointment: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          appointment_date: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          query_date_range: v.pipe(v.string(), v.description('')),
          appointment_date_range: v.pipe(v.string(), v.description('')),
          query_date: v.pipe(v.string(), v.description('')),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(CoverageSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEligibilityChecksId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        appointment: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        appointment_date: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        query_date_range: v.optional(v.pipe(v.string(), v.description(''))),
        appointment_date_range: v.optional(v.pipe(v.string(), v.description(''))),
        query_date: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(CoverageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEobs: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(EOBObjectSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiEobs: t.procedure
    .input(
      v.partial(v.object({ doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')) })),
    )
    .output(EOBObjectSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiEobsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(EOBObjectSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeeSchedules: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          code: v.pipe(v.string(), v.description('')),
          code_type: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          payer_id: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(DoctorFeeScheduleSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiFeeSchedulesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        code: v.optional(v.pipe(v.string(), v.description(''))),
        code_type: v.optional(v.pipe(v.string(), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        payer_id: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(DoctorFeeScheduleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImplantableDevices: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          mu_date: v.pipe(v.string(), v.description('')),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          mu_date_range: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(ImplantableDeviceSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiImplantableDevicesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        mu_date: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        mu_date_range: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(ImplantableDeviceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInsurances: t.procedure
    .input(
      v.object({
        cursor: v.optional(v.pipe(v.string(), v.description('The pagination cursor value.'))),
        page_size: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
        ),
        payer_type: v.pipe(v.string(), v.description('')),
        term: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(InsuranceSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInsurancesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        payer_type: v.pipe(v.string(), v.description('')),
        term: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .output(InsuranceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInventoryCategories: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(InventoryCategorySchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInventoryCategoriesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(InventoryCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInventoryVaccines: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          status: v.pipe(v.string(), v.description('')),
          cvx_code: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(InventoryVaccineSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiInventoryVaccines: t.procedure
    .input(
      v.partial(
        v.object({
          status: v.pipe(v.string(), v.description('')),
          cvx_code: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(InventoryVaccineSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiInventoryVaccinesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        status: v.optional(v.pipe(v.string(), v.description(''))),
        cvx_code: v.optional(v.pipe(v.string(), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(InventoryVaccineSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabDocuments: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(LabOrderDocumentSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLabDocuments: t.procedure
    .input(
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(LabOrderDocumentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabDocumentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(LabOrderDocumentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLabDocumentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLabDocumentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLabDocumentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabOrders: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(LabOrderSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLabOrders: t.procedure
    .input(
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(LabOrderSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabOrdersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(LabOrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLabOrdersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLabOrdersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLabOrdersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabOrdersSummary: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(LabOrderSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabOrdersSummaryId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(LabOrderSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabResults: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          order: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(LabResultSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLabResults: t.procedure
    .input(
      v.partial(
        v.object({
          order: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(LabResultSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabResultsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        order: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(LabResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLabResultsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        order: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLabResultsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        order: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLabResultsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        order: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabTests: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          order: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(LabTestSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLabTests: t.procedure
    .input(
      v.partial(
        v.object({
          order: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(LabTestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLabTestsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        order: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(LabTestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLabTestsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        order: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLabTestsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        order: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLabTestsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        order: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLineItems: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          posted_date: v.pipe(v.string(), v.description('')),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          office: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          appointment: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          service_date: v.pipe(v.string(), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(BillingLineItemSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiLineItems: t.procedure
    .input(
      v.partial(
        v.object({
          posted_date: v.pipe(v.string(), v.description('')),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          office: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          appointment: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          service_date: v.pipe(v.string(), v.description('')),
        }),
      ),
    )
    .output(BillingLineItemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiLineItemsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        posted_date: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        office: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        appointment: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        service_date: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .output(BillingLineItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiLineItemsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        posted_date: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        office: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        appointment: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        service_date: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiLineItemsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        posted_date: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        office: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        appointment: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        service_date: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiLineItemsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        posted_date: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        office: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        appointment: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        service_date: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMedications: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(PatientDrugSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMedications: t.procedure
    .input(
      v.partial(
        v.object({
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(PatientDrugSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMedicationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(PatientDrugSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMedicationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMedicationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMedicationsIdAppendToPharmacyNote: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMessages: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          responsible_user: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          updated_since: v.pipe(v.string(), v.description('')),
          received_since: v.pipe(v.string(), v.description('')),
          owner: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          type: v.pipe(v.string(), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(DoctorMessageSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiMessages: t.procedure
    .input(
      v.partial(
        v.object({
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          responsible_user: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          updated_since: v.pipe(v.string(), v.description('')),
          received_since: v.pipe(v.string(), v.description('')),
          owner: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          type: v.pipe(v.string(), v.description('')),
        }),
      ),
    )
    .output(DoctorMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiMessagesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        responsible_user: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        updated_since: v.optional(v.pipe(v.string(), v.description(''))),
        received_since: v.optional(v.pipe(v.string(), v.description(''))),
        owner: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        type: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .output(DoctorMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiMessagesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        responsible_user: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        updated_since: v.optional(v.pipe(v.string(), v.description(''))),
        received_since: v.optional(v.pipe(v.string(), v.description(''))),
        owner: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        type: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiMessagesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        responsible_user: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        updated_since: v.optional(v.pipe(v.string(), v.description(''))),
        received_since: v.optional(v.pipe(v.string(), v.description(''))),
        owner: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        type: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiMessagesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        responsible_user: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        updated_since: v.optional(v.pipe(v.string(), v.description(''))),
        received_since: v.optional(v.pipe(v.string(), v.description(''))),
        owner: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        type: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOffices: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(OfficeSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiOfficesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(OfficeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiOfficesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiOfficesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiOfficesIdAddExamRoom: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(OfficeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientCommunications: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(PatientCommunicationSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientCommunications: t.procedure
    .input(
      v.partial(
        v.object({
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(PatientCommunicationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientCommunicationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(PatientCommunicationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientCommunicationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientCommunicationsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientFlagTypes: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(PatientFlagTypeSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientFlagTypes: t.procedure
    .input(
      v.partial(v.object({ doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')) })),
    )
    .output(PatientFlagTypeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientFlagTypesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(PatientFlagTypeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientFlagTypesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientFlagTypesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientInterventions: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(PatientInterventionSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientInterventions: t.procedure
    .input(
      v.partial(
        v.object({
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(PatientInterventionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientInterventionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(PatientInterventionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientInterventionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientInterventionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientLabResults: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          ordering_doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(PatientLabResultSetSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientLabResults: t.procedure
    .input(
      v.partial(
        v.object({
          ordering_doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(PatientLabResultSetSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientLabResultsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        ordering_doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(PatientLabResultSetSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientLabResultsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        ordering_doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPatientLabResultsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        ordering_doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientLabResultsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        ordering_doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientMessages: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(PatientMessageSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientMessages: t.procedure
    .input(
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(PatientMessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientMessagesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(PatientMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientMessagesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientMessagesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientPaymentLog: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          since: v.pipe(v.string(), v.description('')),
          office: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(CashPaymentLogSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientPaymentLogId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        office: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(CashPaymentLogSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientPayments: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(CashPaymentSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientPayments: t.procedure
    .input(
      v.partial(
        v.object({
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(CashPaymentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientPaymentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(CashPaymentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientPhysicalExams: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(PatientPhysicalExamSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientPhysicalExams: t.procedure
    .input(
      v.partial(
        v.object({
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(PatientPhysicalExamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientPhysicalExamsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(PatientPhysicalExamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientPhysicalExamsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientPhysicalExamsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientRiskAssessments: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(PatientRiskAssessmentSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientRiskAssessments: t.procedure
    .input(
      v.partial(
        v.object({
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(PatientRiskAssessmentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientRiskAssessmentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(PatientRiskAssessmentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientRiskAssessmentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientRiskAssessmentsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientVaccineRecords: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          cvx_code: v.pipe(v.string(), v.description('')),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(PatientVaccineRecordSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientVaccineRecords: t.procedure
    .input(
      v.partial(
        v.object({
          cvx_code: v.pipe(v.string(), v.description('')),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(PatientVaccineRecordSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientVaccineRecordsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        cvx_code: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(PatientVaccineRecordSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientVaccineRecordsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        cvx_code: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientVaccineRecordsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        cvx_code: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatients: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          first_name: v.pipe(v.string(), v.description('')),
          last_name: v.pipe(v.string(), v.description('')),
          preferred_language: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          gender: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          date_of_birth: v.pipe(v.string(), v.description('')),
          race: v.pipe(v.string(), v.description('')),
          chart_id: v.pipe(v.string(), v.description('')),
          email: v.pipe(v.string(), v.description('')),
          ethnicity: v.pipe(v.string(), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(PatientSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatients: t.procedure
    .input(
      v.partial(
        v.object({
          first_name: v.pipe(v.string(), v.description('')),
          last_name: v.pipe(v.string(), v.description('')),
          preferred_language: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          gender: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          date_of_birth: v.pipe(v.string(), v.description('')),
          race: v.pipe(v.string(), v.description('')),
          chart_id: v.pipe(v.string(), v.description('')),
          email: v.pipe(v.string(), v.description('')),
          ethnicity: v.pipe(v.string(), v.description('')),
        }),
      ),
    )
    .output(PatientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        first_name: v.optional(v.pipe(v.string(), v.description(''))),
        last_name: v.optional(v.pipe(v.string(), v.description(''))),
        preferred_language: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        gender: v.optional(v.pipe(v.string(), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        date_of_birth: v.optional(v.pipe(v.string(), v.description(''))),
        race: v.optional(v.pipe(v.string(), v.description(''))),
        chart_id: v.optional(v.pipe(v.string(), v.description(''))),
        email: v.optional(v.pipe(v.string(), v.description(''))),
        ethnicity: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .output(PatientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        first_name: v.optional(v.pipe(v.string(), v.description(''))),
        last_name: v.optional(v.pipe(v.string(), v.description(''))),
        preferred_language: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        gender: v.optional(v.pipe(v.string(), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        date_of_birth: v.optional(v.pipe(v.string(), v.description(''))),
        race: v.optional(v.pipe(v.string(), v.description(''))),
        chart_id: v.optional(v.pipe(v.string(), v.description(''))),
        email: v.optional(v.pipe(v.string(), v.description(''))),
        ethnicity: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPatientsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        first_name: v.optional(v.pipe(v.string(), v.description(''))),
        last_name: v.optional(v.pipe(v.string(), v.description(''))),
        preferred_language: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        gender: v.optional(v.pipe(v.string(), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        date_of_birth: v.optional(v.pipe(v.string(), v.description(''))),
        race: v.optional(v.pipe(v.string(), v.description(''))),
        chart_id: v.optional(v.pipe(v.string(), v.description(''))),
        email: v.optional(v.pipe(v.string(), v.description(''))),
        ethnicity: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        first_name: v.optional(v.pipe(v.string(), v.description(''))),
        last_name: v.optional(v.pipe(v.string(), v.description(''))),
        preferred_language: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        gender: v.optional(v.pipe(v.string(), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        date_of_birth: v.optional(v.pipe(v.string(), v.description(''))),
        race: v.optional(v.pipe(v.string(), v.description(''))),
        chart_id: v.optional(v.pipe(v.string(), v.description(''))),
        email: v.optional(v.pipe(v.string(), v.description(''))),
        ethnicity: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientsIdCcda: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        first_name: v.optional(v.pipe(v.string(), v.description(''))),
        last_name: v.optional(v.pipe(v.string(), v.description(''))),
        preferred_language: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        gender: v.optional(v.pipe(v.string(), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        date_of_birth: v.optional(v.pipe(v.string(), v.description(''))),
        race: v.optional(v.pipe(v.string(), v.description(''))),
        chart_id: v.optional(v.pipe(v.string(), v.description(''))),
        email: v.optional(v.pipe(v.string(), v.description(''))),
        ethnicity: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientsIdOnpatientAccess: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        first_name: v.optional(v.pipe(v.string(), v.description(''))),
        last_name: v.optional(v.pipe(v.string(), v.description(''))),
        preferred_language: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        gender: v.optional(v.pipe(v.string(), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        date_of_birth: v.optional(v.pipe(v.string(), v.description(''))),
        race: v.optional(v.pipe(v.string(), v.description(''))),
        chart_id: v.optional(v.pipe(v.string(), v.description(''))),
        email: v.optional(v.pipe(v.string(), v.description(''))),
        ethnicity: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .output(PatientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientsIdOnpatientAccess: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        first_name: v.optional(v.pipe(v.string(), v.description(''))),
        last_name: v.optional(v.pipe(v.string(), v.description(''))),
        preferred_language: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        gender: v.optional(v.pipe(v.string(), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        date_of_birth: v.optional(v.pipe(v.string(), v.description(''))),
        race: v.optional(v.pipe(v.string(), v.description(''))),
        chart_id: v.optional(v.pipe(v.string(), v.description(''))),
        email: v.optional(v.pipe(v.string(), v.description(''))),
        ethnicity: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .output(PatientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPatientsIdOnpatientAccess: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        first_name: v.optional(v.pipe(v.string(), v.description(''))),
        last_name: v.optional(v.pipe(v.string(), v.description(''))),
        preferred_language: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        gender: v.optional(v.pipe(v.string(), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        date_of_birth: v.optional(v.pipe(v.string(), v.description(''))),
        race: v.optional(v.pipe(v.string(), v.description(''))),
        chart_id: v.optional(v.pipe(v.string(), v.description(''))),
        email: v.optional(v.pipe(v.string(), v.description(''))),
        ethnicity: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientsIdQrda1: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        first_name: v.optional(v.pipe(v.string(), v.description(''))),
        last_name: v.optional(v.pipe(v.string(), v.description(''))),
        preferred_language: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        gender: v.optional(v.pipe(v.string(), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        date_of_birth: v.optional(v.pipe(v.string(), v.description(''))),
        race: v.optional(v.pipe(v.string(), v.description(''))),
        chart_id: v.optional(v.pipe(v.string(), v.description(''))),
        email: v.optional(v.pipe(v.string(), v.description(''))),
        ethnicity: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientsSummary: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          first_name: v.pipe(v.string(), v.description('')),
          last_name: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          gender: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          date_of_birth: v.pipe(v.string(), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(PatientSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiPatientsSummary: t.procedure
    .input(
      v.partial(
        v.object({
          first_name: v.pipe(v.string(), v.description('')),
          last_name: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          gender: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          date_of_birth: v.pipe(v.string(), v.description('')),
        }),
      ),
    )
    .output(PatientSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPatientsSummaryId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        first_name: v.optional(v.pipe(v.string(), v.description(''))),
        last_name: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        gender: v.optional(v.pipe(v.string(), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        date_of_birth: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .output(PatientSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiPatientsSummaryId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        first_name: v.optional(v.pipe(v.string(), v.description(''))),
        last_name: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        gender: v.optional(v.pipe(v.string(), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        date_of_birth: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiPatientsSummaryId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        first_name: v.optional(v.pipe(v.string(), v.description(''))),
        last_name: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        gender: v.optional(v.pipe(v.string(), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        date_of_birth: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiPatientsSummaryId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        first_name: v.optional(v.pipe(v.string(), v.description(''))),
        last_name: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        gender: v.optional(v.pipe(v.string(), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        date_of_birth: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrescriptionMessages: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          parent_message: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(PrescriptionMessageSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiPrescriptionMessagesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        parent_message: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(PrescriptionMessageSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProblems: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(PatientProblemSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiProblems: t.procedure
    .input(
      v.partial(
        v.object({
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(PatientProblemSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProblemsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(PatientProblemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiProblemsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiProblemsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProcedures: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          mu_date: v.pipe(v.string(), v.description('')),
          patient: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          mu_date_range: v.pipe(v.string(), v.description('')),
          appointment: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          service_date: v.pipe(v.string(), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(BillingLineItemSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiProceduresId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        mu_date: v.optional(v.pipe(v.string(), v.description(''))),
        patient: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        mu_date_range: v.optional(v.pipe(v.string(), v.description(''))),
        appointment: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        service_date: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .output(BillingLineItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReminderProfiles: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(ReminderProfileSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiReminderProfiles: t.procedure
    .input(
      v.partial(v.object({ doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')) })),
    )
    .output(ReminderProfileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiReminderProfilesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(ReminderProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiReminderProfilesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiReminderProfilesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiReminderProfilesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiSublabs: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(LabVendorLocationSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiSublabs: t.procedure.output(LabVendorLocationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getApiSublabsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('A unique integer value identifying this lab vendor location.'),
        ),
      }),
    )
    .output(LabVendorLocationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiSublabsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('A unique integer value identifying this lab vendor location.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiSublabsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('A unique integer value identifying this lab vendor location.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiSublabsId: t.procedure
    .input(
      v.object({
        id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('A unique integer value identifying this lab vendor location.'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskCategories: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          since: v.pipe(v.string(), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(TaskCategorySchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTaskCategories: t.procedure
    .input(v.partial(v.object({ since: v.pipe(v.string(), v.description('')) })))
    .output(TaskCategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskCategoriesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .output(TaskCategorySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTaskCategoriesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTaskCategoriesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskNotes: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          task: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          since: v.pipe(v.string(), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(TaskNoteSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTaskNotes: t.procedure
    .input(
      v.partial(
        v.object({
          task: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          since: v.pipe(v.string(), v.description('')),
        }),
      ),
    )
    .output(TaskNoteSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskNotesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        task: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .output(TaskNoteSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTaskNotesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        task: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTaskNotesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        task: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskStatuses: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          since: v.pipe(v.string(), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(TaskStatusSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTaskStatuses: t.procedure
    .input(v.partial(v.object({ since: v.pipe(v.string(), v.description('')) })))
    .output(TaskStatusSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskStatusesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .output(TaskStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTaskStatusesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTaskStatusesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        since: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          assignee_user: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          status: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          assignee_group: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          category: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(TaskTemplateSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTaskTemplates: t.procedure
    .input(
      v.partial(
        v.object({
          assignee_user: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          status: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          assignee_group: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          category: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(TaskTemplateSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTaskTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        assignee_user: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        status: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        assignee_group: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        category: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(TaskTemplateSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTaskTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        assignee_user: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        status: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        assignee_group: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        category: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTaskTemplatesId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        assignee_user: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        status: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        assignee_group: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        category: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasks: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          status: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          category: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          due_at_date: v.pipe(v.string(), v.description('')),
          due_at_unknown: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          due_at_since: v.pipe(v.string(), v.description('')),
          assignee_user: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          assignee_group: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          due_at_range: v.pipe(v.string(), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(TaskSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiTasks: t.procedure
    .input(
      v.partial(
        v.object({
          status: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          category: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          due_at_date: v.pipe(v.string(), v.description('')),
          due_at_unknown: v.pipe(v.string(), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          due_at_since: v.pipe(v.string(), v.description('')),
          assignee_user: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          assignee_group: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          due_at_range: v.pipe(v.string(), v.description('')),
        }),
      ),
    )
    .output(TaskSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTasksId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        status: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        category: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        due_at_date: v.optional(v.pipe(v.string(), v.description(''))),
        due_at_unknown: v.optional(v.pipe(v.string(), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        due_at_since: v.optional(v.pipe(v.string(), v.description(''))),
        assignee_user: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        assignee_group: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        due_at_range: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .output(TaskSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiTasksId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        status: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        category: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        due_at_date: v.optional(v.pipe(v.string(), v.description(''))),
        due_at_unknown: v.optional(v.pipe(v.string(), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        due_at_since: v.optional(v.pipe(v.string(), v.description(''))),
        assignee_user: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        assignee_group: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        due_at_range: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiTasksId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        status: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        category: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        due_at_date: v.optional(v.pipe(v.string(), v.description(''))),
        due_at_unknown: v.optional(v.pipe(v.string(), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        due_at_since: v.optional(v.pipe(v.string(), v.description(''))),
        assignee_user: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        assignee_group: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        due_at_range: v.optional(v.pipe(v.string(), v.description(''))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransactions: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          line_item: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          posted_date: v.pipe(v.string(), v.description('')),
          appointment: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
          since: v.pipe(v.string(), v.description('')),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(LineItemTransactionSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiTransactionsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        line_item: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        posted_date: v.optional(v.pipe(v.string(), v.description(''))),
        appointment: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
        since: v.optional(v.pipe(v.string(), v.description(''))),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(LineItemTransactionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserGroups: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(UserProfilesGroupSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUserGroupsId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(UserProfilesGroupSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsers: t.procedure
    .input(
      v.partial(
        v.object({
          cursor: v.pipe(v.string(), v.description('The pagination cursor value.')),
          page_size: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of results to return per page.'),
          ),
          doctor: v.pipe(v.pipe(v.number(), v.integer()), v.description('')),
        }),
      ),
    )
    .output(
      v.pipe(
        v.partial(
          v.object({
            data: v.pipe(v.array(UserProfileSchema), v.description('result data')),
            next: v.pipe(v.string(), v.description('Next Paginated page')),
            previous: v.pipe(v.string(), v.description('Previous paginated page')),
          }),
        ),
        v.description('Paginated Result'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiUsersId: t.procedure
    .input(
      v.object({
        id: v.pipe(v.string(), v.description('')),
        doctor: v.optional(v.pipe(v.pipe(v.number(), v.integer()), v.description(''))),
      }),
    )
    .output(UserProfileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
