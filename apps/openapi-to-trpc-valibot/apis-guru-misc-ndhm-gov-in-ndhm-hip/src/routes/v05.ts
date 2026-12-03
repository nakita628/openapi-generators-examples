import { initTRPC, TRPCError } from '@trpc/server'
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
  getV05WellKnownOpenidConfiguration: t.procedure.output(OpenIdConfigurationSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05CareContextsDiscover: t.procedure.input(PatientDiscoveryRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05CareContextsOnDiscover: t.procedure.input(PatientDiscoveryResultSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV05Certs: t.procedure.output(CertsSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05ConsentsHipNotify: t.procedure.input(HIPConsentNotificationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05ConsentsHipOnNotify: t.procedure
    .input(HIPConsentNotificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05HealthInformationHipOnRequest: t.procedure
    .input(HIPHealthInformationRequestAcknowledgementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05HealthInformationHipRequest: t.procedure
    .input(HIPHealthInformationRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05HealthInformationNotify: t.procedure
    .input(HealthInformationNotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05HealthInformationTransfer: t.procedure.input(DataNotificationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV05Heartbeat: t.procedure.output(HeartbeatResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05LinksLinkAddContexts: t.procedure
    .input(PatientCareContextLinkRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05LinksLinkConfirm: t.procedure.input(LinkConfirmationRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05LinksLinkInit: t.procedure.input(PatientLinkReferenceRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05LinksLinkOnAddContexts: t.procedure
    .input(PatientCareContextLinkResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05LinksLinkOnConfirm: t.procedure.input(PatientLinkResultSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05LinksLinkOnInit: t.procedure.input(PatientLinkReferenceResultSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05PatientsProfileOnShare: t.procedure.input(ShareProfileResultSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05PatientsProfileShare: t.procedure.input(ShareProfileRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05PatientsSmsNotify: t.procedure.input(PatientSMSNotifcationRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05PatientsSmsOnNotify: t.procedure
    .input(PatientSMSNotifcationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05Sessions: t.procedure
    .input(SessionRequestSchema)
    .output(SessionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05UsersAuthConfirm: t.procedure.input(PatientAuthConfirmRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05UsersAuthFetchModes: t.procedure.input(PatientAuthModeQueryRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05UsersAuthInit: t.procedure.input(PatientAuthInitRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05UsersAuthNotify: t.procedure.input(PatientAuthNotificationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05UsersAuthOnConfirm: t.procedure.input(PatientAuthConfirmResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05UsersAuthOnFetchModes: t.procedure
    .input(PatientAuthModeQueryResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05UsersAuthOnInit: t.procedure.input(PatientAuthInitResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05UsersAuthOnNotify: t.procedure
    .input(PatientAuthNotificationAcknowledgementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
