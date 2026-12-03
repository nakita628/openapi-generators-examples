import { initTRPC, TRPCError } from '@trpc/server'
import { Schema } from 'effect'
import {
  CertsSchema,
  DataNotificationSchema,
  HIPConsentNotificationResponseSchema,
  HIPConsentNotificationSchema,
  HIPHealthInformationRequestAcknowledgementSchema,
  HIPHealthInformationRequestSchema,
  HealthInformationNotificationSchema,
  HeartbeatResponseSchema,
  LinkConfirmationRequestSchema,
  OpenIdConfigurationSchema,
  PatientAuthConfirmRequestSchema,
  PatientAuthConfirmResponseSchema,
  PatientAuthInitRequestSchema,
  PatientAuthInitResponseSchema,
  PatientAuthModeQueryRequestSchema,
  PatientAuthModeQueryResponseSchema,
  PatientAuthNotificationAcknowledgementSchema,
  PatientAuthNotificationSchema,
  PatientCareContextLinkRequestSchema,
  PatientCareContextLinkResponseSchema,
  PatientDiscoveryRequestSchema,
  PatientDiscoveryResultSchema,
  PatientLinkReferenceRequestSchema,
  PatientLinkReferenceResultSchema,
  PatientLinkResultSchema,
  PatientSMSNotifcationRequestSchema,
  PatientSMSNotifcationResponseSchema,
  SessionRequestSchema,
  SessionResponseSchema,
  ShareProfileRequestSchema,
  ShareProfileResultSchema,
} from '../components'

const t = initTRPC.create()

export const v05Router = t.router({
  getV05WellKnownOpenidConfiguration: t.procedure
    .output(Schema.toStandardSchemaV1(OpenIdConfigurationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05CareContextsDiscover: t.procedure
    .input(Schema.toStandardSchemaV1(PatientDiscoveryRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05CareContextsOnDiscover: t.procedure
    .input(Schema.toStandardSchemaV1(PatientDiscoveryResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV05Certs: t.procedure.output(Schema.toStandardSchemaV1(CertsSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05ConsentsHipNotify: t.procedure
    .input(Schema.toStandardSchemaV1(HIPConsentNotificationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05ConsentsHipOnNotify: t.procedure
    .input(Schema.toStandardSchemaV1(HIPConsentNotificationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05HealthInformationHipOnRequest: t.procedure
    .input(Schema.toStandardSchemaV1(HIPHealthInformationRequestAcknowledgementSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05HealthInformationHipRequest: t.procedure
    .input(Schema.toStandardSchemaV1(HIPHealthInformationRequestSchema))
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
  postV05LinksLinkAddContexts: t.procedure
    .input(Schema.toStandardSchemaV1(PatientCareContextLinkRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05LinksLinkConfirm: t.procedure
    .input(Schema.toStandardSchemaV1(LinkConfirmationRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05LinksLinkInit: t.procedure
    .input(Schema.toStandardSchemaV1(PatientLinkReferenceRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05LinksLinkOnAddContexts: t.procedure
    .input(Schema.toStandardSchemaV1(PatientCareContextLinkResponseSchema))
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
  postV05PatientsProfileOnShare: t.procedure
    .input(Schema.toStandardSchemaV1(ShareProfileResultSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05PatientsProfileShare: t.procedure
    .input(Schema.toStandardSchemaV1(ShareProfileRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05PatientsSmsNotify: t.procedure
    .input(Schema.toStandardSchemaV1(PatientSMSNotifcationRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05PatientsSmsOnNotify: t.procedure
    .input(Schema.toStandardSchemaV1(PatientSMSNotifcationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05Sessions: t.procedure
    .input(Schema.toStandardSchemaV1(SessionRequestSchema))
    .output(Schema.toStandardSchemaV1(SessionResponseSchema))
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
