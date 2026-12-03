import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CertsSchema,
  ConsentArtefactResponseSchema,
  ConsentFetchRequestSchema,
  ConsentRequestInitResponseSchema,
  ConsentRequestSchema,
  ConsentRequestStatusRequestSchema,
  DataNotificationSchema,
  HIRequestSchema,
  HIUConsentNotificationEventSchema,
  HIUConsentNotificationResponseSchema,
  HIUConsentRequestStatusSchema,
  HIUHealthInformationRequestResponseSchema,
  HIUSubscriptionNotificationAcknowledgmentSchema,
  HIUSubscriptionNotificationSchema,
  HIUSubscriptionRequestNotificationAcknowledgementSchema,
  HIUSubscriptionRequestReceiptSchema,
  HealthInformationNotificationSchema,
  HeartbeatResponseSchema,
  OpenIdConfigurationSchema,
  PatientAuthConfirmRequestSchema,
  PatientAuthConfirmResponseSchema,
  PatientAuthInitRequestSchema,
  PatientAuthInitResponseSchema,
  PatientAuthModeQueryRequestSchema,
  PatientAuthModeQueryResponseSchema,
  PatientAuthNotificationAcknowledgementSchema,
  PatientAuthNotificationSchema,
  PatientIdentificationRequestSchema,
  PatientIdentificationResponseSchema,
  SessionRequestSchema,
  SessionResponseSchema,
  SubscriptionApprovalNotificationSchema,
  SubscriptionRequestSchema,
} from '../components'

const t = initTRPC.create()

export const v05Router = t.router({
  getV05WellKnownOpenidConfiguration: t.procedure
    .output(Schema.toStandardSchemaV1(OpenIdConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV05Certs: t.procedure.output(Schema.toStandardSchemaV1(CertsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05ConsentRequestsInit: t.procedure
    .input(Schema.toStandardSchemaV1(ConsentRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05ConsentRequestsOnInit: t.procedure
    .input(Schema.toStandardSchemaV1(ConsentRequestInitResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05ConsentRequestsOnStatus: t.procedure
    .input(Schema.toStandardSchemaV1(HIUConsentRequestStatusSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05ConsentRequestsStatus: t.procedure
    .input(Schema.toStandardSchemaV1(ConsentRequestStatusRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05ConsentsFetch: t.procedure
    .input(Schema.toStandardSchemaV1(ConsentFetchRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05ConsentsHiuNotify: t.procedure
    .input(Schema.toStandardSchemaV1(HIUConsentNotificationEventSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05ConsentsHiuOnNotify: t.procedure
    .input(Schema.toStandardSchemaV1(HIUConsentNotificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05ConsentsOnFetch: t.procedure
    .input(Schema.toStandardSchemaV1(ConsentArtefactResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05HealthInformationCmRequest: t.procedure
    .input(Schema.toStandardSchemaV1(HIRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05HealthInformationHiuOnRequest: t.procedure
    .input(Schema.toStandardSchemaV1(HIUHealthInformationRequestResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05HealthInformationNotify: t.procedure
    .input(Schema.toStandardSchemaV1(HealthInformationNotificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05HealthInformationTransfer: t.procedure
    .input(Schema.toStandardSchemaV1(DataNotificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV05Heartbeat: t.procedure
    .output(Schema.toStandardSchemaV1(HeartbeatResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05PatientsFind: t.procedure
    .input(Schema.toStandardSchemaV1(PatientIdentificationRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05PatientsOnFind: t.procedure
    .input(Schema.toStandardSchemaV1(PatientIdentificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05Sessions: t.procedure
    .input(Schema.toStandardSchemaV1(SessionRequestSchema))
    .output(Schema.toStandardSchemaV1(SessionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05SubscriptionRequestsCmInit: t.procedure
    .input(Schema.toStandardSchemaV1(SubscriptionRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05SubscriptionRequestsHiuNotify: t.procedure
    .input(Schema.toStandardSchemaV1(SubscriptionApprovalNotificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05SubscriptionRequestsHiuOnInit: t.procedure
    .input(Schema.toStandardSchemaV1(HIUSubscriptionRequestReceiptSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05SubscriptionRequestsHiuOnNotify: t.procedure
    .input(Schema.toStandardSchemaV1(HIUSubscriptionRequestNotificationAcknowledgementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05SubscriptionsHiuNotify: t.procedure
    .input(Schema.toStandardSchemaV1(HIUSubscriptionNotificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05SubscriptionsHiuOnNotify: t.procedure
    .input(Schema.toStandardSchemaV1(HIUSubscriptionNotificationAcknowledgmentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05UsersAuthConfirm: t.procedure
    .input(Schema.toStandardSchemaV1(PatientAuthConfirmRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05UsersAuthFetchModes: t.procedure
    .input(Schema.toStandardSchemaV1(PatientAuthModeQueryRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05UsersAuthInit: t.procedure
    .input(Schema.toStandardSchemaV1(PatientAuthInitRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05UsersAuthNotify: t.procedure
    .input(Schema.toStandardSchemaV1(PatientAuthNotificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05UsersAuthOnConfirm: t.procedure
    .input(Schema.toStandardSchemaV1(PatientAuthConfirmResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05UsersAuthOnFetchModes: t.procedure
    .input(Schema.toStandardSchemaV1(PatientAuthModeQueryResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05UsersAuthOnInit: t.procedure
    .input(Schema.toStandardSchemaV1(PatientAuthInitResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05UsersAuthOnNotify: t.procedure
    .input(Schema.toStandardSchemaV1(PatientAuthNotificationAcknowledgementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
