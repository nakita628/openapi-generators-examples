import { initTRPC, TRPCError } from '@trpc/server'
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
  postV05CareContextsOnDiscover: t.procedure.input(PatientDiscoveryResultSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05ConsentRequestsInit: t.procedure.input(ConsentRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05ConsentRequestsStatus: t.procedure
    .input(ConsentRequestStatusRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05ConsentsFetch: t.procedure.input(ConsentFetchRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05ConsentsHipOnNotify: t.procedure
    .input(HIPConsentNotificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05ConsentsHiuOnNotify: t.procedure
    .input(HIUConsentNotificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05HealthInformationNotify: t.procedure
    .input(HealthInformationNotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05HealthInformationOnRequest: t.procedure
    .input(HIPHealthInformationRequestAcknowledgementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05HealthInformationRequest: t.procedure.input(HIRequestSchema).mutation(() => {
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
  postV05LinksLinkOnConfirm: t.procedure.input(PatientLinkResultSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05LinksLinkOnInit: t.procedure.input(PatientLinkReferenceResultSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05PatientsFind: t.procedure.input(PatientIdentificationRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05PatientsProfileOnShare: t.procedure.input(ShareProfileResultSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05SubscriptionRequestsCmInit: t.procedure.input(SubscriptionRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05SubscriptionRequestsHiuOnNotify: t.procedure
    .input(HIUSubscriptionRequestNotificationAcknowledgementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05SubscriptionsHiuOnNotify: t.procedure
    .input(HIUSubscriptionNotificationAcknowledgmentSchema)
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
  postV05UsersAuthOnNotify: t.procedure
    .input(PatientAuthNotificationAcknowledgementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
