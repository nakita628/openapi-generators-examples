import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CertsSchema,
  ConsentArtefactResponseSchema,
  ConsentFetchRequestSchema,
  ConsentRequestInitResponseSchema,
  ConsentRequestSchema,
  ConsentRequestStatusRequestSchema,
  HIPConsentNotificationResponseSchema,
  HIPConsentNotificationSchema,
  HIPHIRequestSchema,
  HIPHealthInformationRequestAcknowledgementSchema,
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
  PatientIdentificationRequestSchema,
  PatientIdentificationResponseSchema,
  PatientLinkReferenceRequestSchema,
  PatientLinkReferenceResultSchema,
  PatientLinkResultSchema,
  PatientSMSNotifcationRequestSchema,
  PatientSMSNotifcationResponseSchema,
  ServiceProfileResponseSchema,
  SessionRequestSchema,
  SessionResponseSchema,
  ShareProfileRequestSchema,
  ShareProfileResultSchema,
  SubscriptionApprovalNotificationSchema,
  SubscriptionRequestSchema,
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
  postV05ConsentRequestsInit: t.procedure.input(ConsentRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05ConsentRequestsOnInit: t.procedure.input(ConsentRequestInitResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05ConsentRequestsOnStatus: t.procedure.input(HIUConsentRequestStatusSchema).mutation(() => {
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
  postV05ConsentsHipNotify: t.procedure.input(HIPConsentNotificationSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05ConsentsHipOnNotify: t.procedure
    .input(HIPConsentNotificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05ConsentsHiuNotify: t.procedure.input(HIUConsentNotificationEventSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05ConsentsHiuOnNotify: t.procedure
    .input(HIUConsentNotificationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05ConsentsOnFetch: t.procedure.input(ConsentArtefactResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05HealthInformationCmOnRequest: t.procedure
    .input(HIUHealthInformationRequestResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05HealthInformationCmRequest: t.procedure.input(HIRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05HealthInformationHipOnRequest: t.procedure
    .input(HIPHealthInformationRequestAcknowledgementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05HealthInformationHipRequest: t.procedure.input(HIPHIRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05HealthInformationNotify: t.procedure
    .input(HealthInformationNotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV05Heartbeat: t.procedure.output(HeartbeatResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getV05HiServicesServiceId: t.procedure
    .input(v.object({ 'service-id': v.string() }))
    .output(ServiceProfileResponseSchema)
    .query(() => {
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
  postV05PatientsFind: t.procedure.input(PatientIdentificationRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05PatientsOnFind: t.procedure.input(PatientIdentificationResponseSchema).mutation(() => {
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
  postV05SubscriptionRequestsCmInit: t.procedure.input(SubscriptionRequestSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postV05SubscriptionRequestsCmOnInit: t.procedure
    .input(HIUSubscriptionRequestReceiptSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05SubscriptionRequestsHiuNotify: t.procedure
    .input(SubscriptionApprovalNotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05SubscriptionRequestsHiuOnNotify: t.procedure
    .input(HIUSubscriptionRequestNotificationAcknowledgementSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV05SubscriptionsHiuNotify: t.procedure
    .input(HIUSubscriptionNotificationSchema)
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
