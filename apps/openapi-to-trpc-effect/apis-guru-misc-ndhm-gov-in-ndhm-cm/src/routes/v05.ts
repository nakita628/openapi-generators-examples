import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  ConsentFetchRequestSchema,
  ConsentRequestSchema,
  ConsentRequestStatusRequestSchema,
  HIPConsentNotificationResponseSchema,
  HIPHealthInformationRequestAcknowledgementSchema,
  HIRequestSchema,
  HIUConsentNotificationResponseSchema,
  HIUSubscriptionNotificationAcknowledgmentSchema,
  HIUSubscriptionRequestNotificationAcknowledgementSchema,
  HealthInformationNotificationSchema,
  HeartbeatResponseSchema,
  PatientAuthConfirmRequestSchema,
  PatientAuthInitRequestSchema,
  PatientAuthModeQueryRequestSchema,
  PatientAuthNotificationAcknowledgementSchema,
  PatientCareContextLinkRequestSchema,
  PatientDiscoveryResultSchema,
  PatientIdentificationRequestSchema,
  PatientLinkReferenceResultSchema,
  PatientLinkResultSchema,
  ShareProfileResultSchema,
  SubscriptionRequestSchema,
} from '../components'

const t = initTRPC.create()

export const v05Router = t.router({
  postV05CareContextsOnDiscover: t.procedure
    .input(Schema.toStandardSchemaV1(PatientDiscoveryResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05ConsentRequestsInit: t.procedure
    .input(Schema.toStandardSchemaV1(ConsentRequestSchema))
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
  postV05ConsentsHipOnNotify: t.procedure
    .input(Schema.toStandardSchemaV1(HIPConsentNotificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05ConsentsHiuOnNotify: t.procedure
    .input(Schema.toStandardSchemaV1(HIUConsentNotificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05HealthInformationNotify: t.procedure
    .input(Schema.toStandardSchemaV1(HealthInformationNotificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05HealthInformationOnRequest: t.procedure
    .input(Schema.toStandardSchemaV1(HIPHealthInformationRequestAcknowledgementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05HealthInformationRequest: t.procedure
    .input(Schema.toStandardSchemaV1(HIRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV05Heartbeat: t.procedure
    .output(Schema.toStandardSchemaV1(HeartbeatResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05LinksLinkAddContexts: t.procedure
    .input(Schema.toStandardSchemaV1(PatientCareContextLinkRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05LinksLinkOnConfirm: t.procedure
    .input(Schema.toStandardSchemaV1(PatientLinkResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05LinksLinkOnInit: t.procedure
    .input(Schema.toStandardSchemaV1(PatientLinkReferenceResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05PatientsFind: t.procedure
    .input(Schema.toStandardSchemaV1(PatientIdentificationRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05PatientsProfileOnShare: t.procedure
    .input(Schema.toStandardSchemaV1(ShareProfileResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05SubscriptionRequestsCmInit: t.procedure
    .input(Schema.toStandardSchemaV1(SubscriptionRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05SubscriptionRequestsHiuOnNotify: t.procedure
    .input(Schema.toStandardSchemaV1(HIUSubscriptionRequestNotificationAcknowledgementSchema))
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
  postV05UsersAuthOnNotify: t.procedure
    .input(Schema.toStandardSchemaV1(PatientAuthNotificationAcknowledgementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
