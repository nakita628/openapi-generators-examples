import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getV05WellKnownOpenidConfiguration = os
  .route({
    method: 'GET',
    path: '/v0.5/.well-known/openid-configuration',
    tags: ['sessions'],
    summary: 'Get openid configuration',
  })
  .output(OpenIdConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05CareContextsDiscover = os
  .route({
    method: 'POST',
    path: '/v0.5/care-contexts/discover',
    tags: ['discovery', 'cm facing'],
    summary: "Discover patient's accounts",
    description:
      'Request for patient care context discover, made by CM for a specific HIP. It is expected that HIP will subsequently return either zero or one patient record with (potentially masked) associated care contexts\n  1. **At least one of the verified identifier matches**\n  2. **Name (fuzzy), gender matches**\n  3. **If YoB was given, age band(+-2) matches**\n  4. **If unverified identifiers were given, one of them matches**\n  5. **If more than one patient records would be found after aforementioned steps, then patient who matches most verified and unverified identifiers would be returned.**\n  6. **If there would be still more than one patients (after ranking) error would be returned**\n  7. **Intended HIP should be able to resolve and identify results returned in the subsequent link confirmation request via the specified transactionId**\n  8. **Intended HIP should store the discovery results with transactionId and care contexts discovered for subsequent link initiation**\n',
    successStatus: 202,
    successDescription: 'Request accepted',
  })
  .input(PatientDiscoveryRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05CareContextsOnDiscover = os
  .route({
    method: 'POST',
    path: '/v0.5/care-contexts/on-discover',
    tags: ['discovery', 'cm facing'],
    summary: "Response to patient's account discovery request",
    description:
      'Result of patient care-context discovery request at HIP end. If a matching patient found with zero or more care contexts associated, it is specified as result attribute. If the prior discovery request, resulted in errors then it is specified in the error attribute. Reasons of errors can be \n  1. **more than one definitive match for the given request** \n  2. **no verified identifer was specified**\n',
    successStatus: 202,
    successDescription: 'Request accepted',
  })
  .input(PatientDiscoveryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV05Certs = os
  .route({
    method: 'GET',
    path: '/v0.5/certs',
    tags: ['sessions'],
    summary: 'Get certs for JWT verification',
  })
  .output(CertsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05ConsentRequestsInit = os
  .route({
    method: 'POST',
    path: '/v0.5/consent-requests/init',
    tags: ['consent flow', 'hiu facing'],
    summary: 'Create consent request',
    description: 'Creates a consent request to get data about a patient by HIU user.',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(ConsentRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05ConsentRequestsOnInit = os
  .route({
    method: 'POST',
    path: '/v0.5/consent-requests/on-init',
    tags: ['consent flow', 'cm facing'],
    summary: 'Response to consent request',
    description:
      'Result of consent request creation for a patient. **consentRequest.id** represents the consentrequest id created by CM. The result must contain either **consentRequest** or the **error** caused. <br/>\n  Reasons for error may be\n  * Invalid references (e.g patient id, hiu id), purpose, hiTypes, ranges, persmission\n',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(ConsentRequestInitResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05ConsentRequestsOnStatus = os
  .route({
    method: 'POST',
    path: '/v0.5/consent-requests/on-status',
    tags: ['consent flow', 'cm facing'],
    summary: 'Result of consent request status',
    description:
      'Result of consent request done previously. Status of request can be GRANTED,  DENIED, EXPIRED. If the request was GRANTED, then \n',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(HIUConsentRequestStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05ConsentRequestsStatus = os
  .route({
    method: 'POST',
    path: '/v0.5/consent-requests/status',
    tags: ['consent flow', 'hiu facing'],
    summary: 'Get consent request status',
    description: 'Get status of consent request done previously',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(ConsentRequestStatusRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05ConsentsFetch = os
  .route({
    method: 'POST',
    path: '/v0.5/consents/fetch',
    tags: ['consent flow', 'hiu facing'],
    summary: 'Get consent artefact',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(ConsentFetchRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05ConsentsHipNotify = os
  .route({
    method: 'POST',
    path: '/v0.5/consents/hip/notify',
    tags: ['consent flow', 'cm facing'],
    summary: 'Consent notification',
    description:
      'Notification of consents to health information providers consent request granted, consent revoked, consent expired. Only the GRANTED, REVOKED and EXPIRED status notifications will be sent to HIP.\n  1. If consent is granted, status=GRANTED, then consentDetail contains the consent artefact details and signature is available. \n  2. If consent is revoked, then status=REVOKED, and consentId specifes which consent artefact is revoked. \n  3. If the consent has expired, then status=EXPIRED, and consentId specifies which consent artefact has expired. Note, this is also responsibility of the HIP to keep track of consent expiry. Any data request on expired consent artefact must not be done. \n',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(HIPConsentNotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05ConsentsHipOnNotify = os
  .route({
    method: 'POST',
    path: '/v0.5/consents/hip/on-notify',
    tags: ['consent flow', 'hip facing'],
    summary: 'Consent notification',
    description:
      'This API is called by HIP as acknowledgement to notification of consents, in cases of consent revocation and expiration. \n',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(HIPConsentNotificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05ConsentsHiuNotify = os
  .route({
    method: 'POST',
    path: '/v0.5/consents/hiu/notify',
    tags: ['consent flow', 'cm facing'],
    summary: 'Consent notification',
    description:
      'Health information user will get notified about the consent request granted or denied, consent revoked, consent expired. \n1. For consent request grant, status=GRANTED, consentRequestId=<consent-request-id>, and consentArtefacts is an array of generated consent artefact Ids.\n2. For consent request expiry, status=EXPIRED, consentRequestId=<consent-request-id>\n3. For consent request denied, status=DENIED, consentRequestId=<consent-request-id>\n4. For consent revocation, status=REVOKED, consentArtefacts is an array of revoked consent artefact ids\n',
    successStatus: 202,
    successDescription: 'Request Accepted.',
  })
  .input(HIUConsentNotificationEventSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05ConsentsHiuOnNotify = os
  .route({
    method: 'POST',
    path: '/v0.5/consents/hiu/on-notify',
    tags: ['consent flow', 'hiu facing'],
    summary: 'Consent notification',
    description:
      'This API is called by HIU as acknowledgement to consent notifications, specifically for cases when consent is REVOKED or EXPIRED.\n',
    successStatus: 202,
    successDescription: 'Request Accepted.',
  })
  .input(HIUConsentNotificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05ConsentsOnFetch = os
  .route({
    method: 'POST',
    path: '/v0.5/consents/on-fetch',
    tags: ['consent flow', 'cm facing'],
    summary: 'Result of fetch request for a consent artefact',
    description:
      'Must contain either consentDetail or error. Possible reason of errors are \n1. consentId passed through /fetch is invalid\n',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(ConsentArtefactResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05HealthInformationCmOnRequest = os
  .route({
    method: 'POST',
    path: '/v0.5/health-information/cm/on-request',
    tags: ['data flow', 'cm facing'],
    summary: 'Health information data request',
    description:
      'Callback API for acknowledgement of Health information request of HIU. CM calls this API when it has validated the Health Information request given the consent id. Either the **hiRequest** or **error** would need to be specified. If the health info request was valid, then the ***hiRequest.transactionId*** specifies the transaction context against which HIP would send over the data.  Possible cases of errors are\n  1. **Invalid consent artefact id**\n  2. **Consent has expired**\n  3. **Date ranges are invalid**\n',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(HIUHealthInformationRequestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05HealthInformationCmRequest = os
  .route({
    method: 'POST',
    path: '/v0.5/health-information/cm/request',
    tags: ['data flow', 'hiu facing'],
    summary: 'Health information data request',
    description:
      'Request for Health information against a consent id. CM would generate a transactionId against each consent and pass it as trnasaction context / correlation id to the HIP and also return the same to HIU via /on-request. \n',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(HIRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05HealthInformationHipOnRequest = os
  .route({
    method: 'POST',
    path: '/v0.5/health-information/hip/on-request',
    tags: ['data flow', 'hip facing'],
    summary: 'Health information data request',
    description:
      'API called by HIP to acknowledge Health information request receipt. Either the **hiRequest** or **error** must be specified. **hiRequest** element returns the same transactionId as before with a status indicating that the request is acknowledged.  \n',
    successStatus: 202,
    successDescription: 'Request accepted.',
  })
  .input(HIPHealthInformationRequestAcknowledgementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05HealthInformationHipRequest = os
  .route({
    method: 'POST',
    path: '/v0.5/health-information/hip/request',
    tags: ['data flow', 'cm facing'],
    summary: 'Health information data request',
    description:
      'API called by CM to request Health information from HIP against a validated consent artefact. The transactionId is the correlation id that HIP should use use when pushing data to the **dataPushUrl**. \n',
    successStatus: 202,
    successDescription: 'Request accepted.',
  })
  .input(HIPHIRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05HealthInformationNotify = os
  .route({
    method: 'POST',
    path: '/v0.5/health-information/notify',
    tags: ['data flow', 'hip facing', 'hiu facing'],
    summary: 'Notifications corresponding to events during data flow',
    description:
      'API called by HIU and HIP during data-transfer. \n1. HIP on transfer of data would send **sessionStatus** - one of [TRANSFERRED, FAILED]\n2. HIP would also send **hiStatus** for each *careContextReference* - on of [DELIVERED, ERRORED]\n3. HIU on receipt of data would send **sessionStatus** - one of [TRANSFERRED, FAILED]. For example, FAILED when if data was not sent or if invalid data was sent\n4. HIU would also send **hiStatus** for each *careContextReference* - one of [OK, ERRORED] \n',
    successStatus: 204,
    successDescription: 'Notification is Accepted',
  })
  .input(HealthInformationNotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV05Heartbeat = os
  .route({
    method: 'GET',
    path: '/v0.5/heartbeat',
    tags: ['monitoring'],
    summary: 'Get consent request status',
  })
  .output(HeartbeatResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV05HiServicesServiceId = os
  .route({
    method: 'GET',
    path: '/v0.5/hi-services/{service-id}',
    tags: ['services'],
    summary: 'Get bridge service details/profile by the serviceId provided.',
    description:
      'This API is meant for displaying the bridge service details by the serviceId provided .\n',
    successDescription: 'service details fetched successfully',
  })
  .input(type({ 'service-id': type('string') }))
  .output(ServiceProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05LinksLinkAddContexts = os
  .route({
    method: 'POST',
    path: '/v0.5/links/link/add-contexts',
    tags: ['link', 'hip facing'],
    summary: 'API for HIP initiated care-context linking for patient',
    description:
      'API to submit care-context to CM for HIP initiated linking. The API must accompany the "accessToken" fetched in the users/auth process.  \n  1. subsequent usage for accessToken may be invalid if it was meant for one-time usage or if it expired\n',
    successStatus: 202,
    successDescription: 'accepted',
  })
  .input(PatientCareContextLinkRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05LinksLinkConfirm = os
  .route({
    method: 'POST',
    path: '/v0.5/links/link/confirm',
    tags: ['link', 'cm facing'],
    summary: 'Token submission by Consent Manager for link confirmation',
    description: 'API to submit the token that was sent by HIP during the link request. \n',
    successStatus: 202,
    successDescription: 'accepted',
  })
  .input(LinkConfirmationRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05LinksLinkInit = os
  .route({
    method: 'POST',
    path: '/v0.5/links/link/init',
    tags: ['link', 'cm facing'],
    summary: "Link patient's care contexts",
    description:
      'Request from CM to links care contexts associated with only one patient\n  1. **Validate account reference number and care context reference number**\n  2. **Validate transactionId in the request with discovery request entry to check whether there was a discovery\n      and were these care contexts discovered or not for a given patient**\n  3. **Before eventual link confirmation, HIP needs to authenticate the request with the patient(eg: OTP verification)**\n  4. **HIP should communicate the mode of authentication of a successful request to Consent Manager**\n',
    successStatus: 202,
    successDescription: 'Request accepted',
  })
  .input(PatientLinkReferenceRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05LinksLinkOnAddContexts = os
  .route({
    method: 'POST',
    path: '/v0.5/links/link/on-add-contexts',
    tags: ['link', 'cm facing'],
    summary: 'callback API for HIP initiated patient linking /link/add-context',
    description:
      'If the accessToken is valid for purpose of linking, and specified details provided, CM will send "acknoweldgement.status" as SUCCESS. If any error occcurred, for example invalid token, or other required patient or care-context information not provided, then "error" attribute conveys so. \n  1. **accessToken must be valid and must be for the purpose of linking**\n',
    successStatus: 202,
    successDescription: 'accepted',
  })
  .input(PatientCareContextLinkResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05LinksLinkOnConfirm = os
  .route({
    method: 'POST',
    path: '/v0.5/links/link/on-confirm',
    tags: ['link', 'hip facing'],
    summary: 'Token authenticated by HIP, indicating completion of linkage of care-contexts',
    description:
      'Returns a list of linked care contexts with patient reference number.\n  1. **Validated and linked account reference number**\n  2. **Validated that the token sent from Consent Manager is same as the one generated by HIP**\n  3. **Verified that same Consent Manager which made the link request is sending the token**\n  4. **Results of unmasked linked care contexts with patient reference number**\n',
    successStatus: 202,
    successDescription: 'accepted',
  })
  .input(PatientLinkResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05LinksLinkOnInit = os
  .route({
    method: 'POST',
    path: '/v0.5/links/link/on-init',
    tags: ['link', 'hip facing'],
    summary: "Response to patient's care context link request",
    description:
      'Result of patient care-context link request from HIP end. This happens in context of previous discovery of patient found at HIP end, therefore the link requests ought to be in reference to the patient reference and care-context references previously returned by the HIP. The correlation of discovery and link request is maintained through the transactionId. HIP should have\n  1. **Validated transactionId in the request to check whether there was a discovery done previously, and the link request corresponds to returned patient care care context references**\n  2. **Before returning the response, HIP should have sent an authentication request to the patient(eg: OTP verification)**\n  3. **HIP should communicate the mode of authentication of a successful request**\n  4. **HIP subsequently should expect the token passed via /link/confirm against the link.referenceNumber passed in this call**\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n  \nThe error section in the body, represents the potential errors that may have occurred. Possible reasons:\n  1. **Patient reference number is invalid**\n  2. **Care context reference numbers are invalid**\n',
    successStatus: 202,
    successDescription: 'Request accepted',
  })
  .input(PatientLinkReferenceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05PatientsFind = os
  .route({
    method: 'POST',
    path: '/v0.5/patients/find',
    tags: ['identification', 'hiu facing'],
    summary: 'Identify a patient by her consent-manager user-id',
    description: 'This API is meant for identify to patient given her consent-manager-user-id\n',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(PatientIdentificationRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05PatientsOnFind = os
  .route({
    method: 'POST',
    path: '/v0.5/patients/on-find',
    tags: ['identification', 'cm facing'],
    summary: 'Identification result for a consent-manager user-id',
    description:
      'If a patient is found then patient.name contains the patients name. \nOtherwise, patient is not provided, and possibly error is raised for invalid requests\nNote in addition to the "Authorization" header, one of the following headers must be specified\n1. specify **X-HIU-ID** if the requester is HIU (identified from /find requester.id)\n2. specify **X-HIP-ID** if the requester is HIP (identified from /find requester.id)\n',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(PatientIdentificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05PatientsProfileOnShare = os
  .route({
    method: 'POST',
    path: '/v0.5/patients/profile/on-share',
    tags: ['profile'],
    summary: "Response to patient's share profile request",
    description: 'Result of patient share profile request at HIP end.\n',
    successStatus: 202,
    successDescription: 'Request accepted',
  })
  .input(ShareProfileResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05PatientsProfileShare = os
  .route({
    method: 'POST',
    path: '/v0.5/patients/profile/share',
    tags: ['profile', 'cm facing'],
    summary: 'Share patient profile details',
    description: "Request for sharing patient's profile details to HIP\n",
    successStatus: 202,
    successDescription: 'Request accepted',
  })
  .input(ShareProfileRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05PatientsSmsNotify = os
  .route({
    method: 'POST',
    path: '/v0.5/patients/sms/notify',
    tags: ['hip facing', 'patient notification'],
    summary: 'API for HIP to send SMS notifications to patients',
    description: 'API to send SMS notifications to patient with custom deeplink.\n',
    successStatus: 202,
    successDescription: 'accepted',
  })
  .input(PatientSMSNotifcationRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05PatientsSmsOnNotify = os
  .route({
    method: 'POST',
    path: '/v0.5/patients/sms/on-notify',
    tags: ['cm facing', 'patient notification'],
    summary: 'Acknowledgment response for SMS notification sent to patient by HIP',
    description:
      'If the SMS notification is successfully sent to patient then "status" will be "ACKNOWLEDGED" with no error.\nIf the SMS notification is failed then "status" will be "ERRORED" with error.\n',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(PatientSMSNotifcationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05Sessions = os
  .route({
    method: 'POST',
    path: '/v0.5/sessions',
    tags: ['sessions'],
    summary: 'Get access token',
  })
  .input(SessionRequestSchema)
  .output(SessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05SubscriptionRequestsCmInit = os
  .route({
    method: 'POST',
    path: '/v0.5/subscription-requests/cm/init',
    tags: ['subscriptions', 'hiu facing'],
    summary: 'Request for subscription',
    description:
      'creates a request for subscription. The subscription categories can be for care-contexts linkages or availability of data against existing care-contexts. Note that the requester must have HIU role',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(SubscriptionRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05SubscriptionRequestsCmOnInit = os
  .route({
    method: 'POST',
    path: '/v0.5/subscription-requests/cm/on-init',
    tags: ['subscriptions', 'cm facing'],
    summary:
      'callback API for the /subscription-requests/cm/init to notify a HIU on acceptance/acknowledgement of the request for subscription.',
    description:
      'This callback API acknowledges the request for subscription from a HIU, and sends back a "id" that will be used when the patient/user approves or denies the subscription. \n',
    successStatus: 202,
    successDescription: 'Request Accepted.',
  })
  .input(HIUSubscriptionRequestReceiptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05SubscriptionRequestsHiuNotify = os
  .route({
    method: 'POST',
    path: '/v0.5/subscription-requests/hiu/notify',
    tags: ['subscriptions', 'cm facing'],
    summary: 'Notification for subscription grant/deny/revoke',
    description:
      'This API is used by CM to notify a HIU to grant or deny a request for subscription, and also to notify that in case an existing subscription is revoked or expired. For notifying that a particular subscription request was GRANTED or DENIED, the **subscriptionRequestId** is passed. \n',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(SubscriptionApprovalNotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05SubscriptionRequestsHiuOnNotify = os
  .route({
    method: 'POST',
    path: '/v0.5/subscription-requests/hiu/on-notify',
    tags: ['subscriptions', 'hiu facing'],
    summary:
      'Callback API for /subscription-requests/hiu/notify to acknowledge receipt of notification.',
    description:
      'This API is called by HIU as acknowledgement to subscription request relevant notifications. \n',
    successStatus: 202,
    successDescription: 'Request Accepted.',
  })
  .input(HIUSubscriptionRequestNotificationAcknowledgementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05SubscriptionsHiuNotify = os
  .route({
    method: 'POST',
    path: '/v0.5/subscriptions/hiu/notify',
    tags: ['subscriptions', 'cm facing'],
    summary: 'Notification to HIU on basis of a granted subscription',
    description:
      'This API is used by CM to notify a HIU for notification relevant to subscription. Notifications are sent to subscribed HIUs whenever a new care-context is linked or new data is available on an existing linked care-context. \n1. if event.category = LINK, then only care-contexts are passed when new care-contexts are linked for patient. \n2. If event.category = DATA, then hiTypes are passed. Care-context is passed only if the subscribed HIU has any valid consent for that care-context\n',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(HIUSubscriptionNotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05SubscriptionsHiuOnNotify = os
  .route({
    method: 'POST',
    path: '/v0.5/subscriptions/hiu/on-notify',
    tags: ['subscriptions', 'hiu facing'],
    summary: 'Callback API for /subscriptions/hiu/notify to acknowledge receipt of notification.',
    description:
      'This API is called by HIU as acknowledgement to consent notifications, specifically for cases when consent is REVOKED or EXPIRED.\n',
    successStatus: 202,
    successDescription: 'Request Accepted.',
  })
  .input(HIUSubscriptionNotificationAcknowledgmentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05UsersAuthConfirm = os
  .route({
    method: 'POST',
    path: '/v0.5/users/auth/confirm',
    tags: ['user auth', 'hip facing', 'hiu facing'],
    summary:
      'Confirmation request sending token, otp or other authentication details from HIP/HIU for confirmation',
    description:
      'This API is called by HIP/HIUs to confirm authentication of users. The transactionId returned by the previous callback API /users/auth/on-init must be sent. If Authentication is successful the callback API will send an "access token" for subsequent purpose specific API calls. Note only **credential.authCode** or **credential.demographic** should be sent\n  1. demographic details are only required for  demographic auth as of now. \n  2. demographic details are required only in MEDIATED cases and if the **auth.mode** so demands. e.g. if **auth.mode** is DEMOGRAPHICS. Usually for demographic authentication, the name, gender and DOB must be exactly as specified in User Account.\n  3. demographic.identifier is optional, however maybe required if authentication so mandates. \n  4. credential.authCode is required for other MEDIATED authentication like MOBILE_OTP, AADHAAR_OTP. \n',
    successStatus: 202,
    successDescription: 'Request accepted',
  })
  .input(PatientAuthConfirmRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05UsersAuthFetchModes = os
  .route({
    method: 'POST',
    path: '/v0.5/users/auth/fetch-modes',
    tags: ['user auth', 'hip facing', 'hiu facing'],
    summary: "Get a patient's authentication modes relevant to specified purpose",
    description:
      'This API is meant for identify supported authentication modes for a patient given a specific purpose\n',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(PatientAuthModeQueryRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05UsersAuthInit = os
  .route({
    method: 'POST',
    path: '/v0.5/users/auth/init',
    tags: ['user auth', 'hip facing', 'hiu facing'],
    summary: 'Initialize authentication from HIP',
    description:
      'This API is called by HIPs to initiate authentication of users. A transactionId is retuned by the corresponding callback API for confirmation of user auth.\n',
    successStatus: 202,
    successDescription: 'Request accepted',
  })
  .input(PatientAuthInitRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05UsersAuthNotify = os
  .route({
    method: 'POST',
    path: '/v0.5/users/auth/notify',
    tags: ['user auth', 'cm facing'],
    summary: 'notification API in case of DIRECT mode of authentication by the CM',
    description:
      'This API is called by CM to confirm authentication of users. The transactionId returned is same as that passed in /auth/on-init. The "auth.status" conveys whether the request was GRANTED or DENIED.\n\n  1. **auth.accessToken** - is specific to the purpose mentioned in the /auth/init. This token needs to be used for initiating the intended action. For example for HIP initiated linking of care-contexts\n  2. **NOTE**, only one of **X-HIP-ID** or **X-HIU-ID** will be sent as part of header, not both.\n  3. The payload is conditional to the purpose of auth. If purpose specified in /auth/init is KYC or KYC_AND_LINK, then patient details are passed. **auth.accessToken** is passed only if the purpose is LINK or KYC_AND_LINK.\n',
    successStatus: 202,
    successDescription: 'Request accepted',
  })
  .input(PatientAuthNotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05UsersAuthOnConfirm = os
  .route({
    method: 'POST',
    path: '/v0.5/users/auth/on-confirm',
    tags: ['user auth', 'cm facing'],
    summary:
      'callback API for /auth/confirm (in case of MEDIATED auth) to confirm user authentication or not',
    description:
      'This API is called by CM to confirm authentication of users.\n\n  1. **auth.accessToken** - is specific to the purpose mentioned in the /auth/init. This token needs to be used for initiating the intended action. For example for HIP initiated linking of care-contexts\n  2. **NOTE**, only one of **X-HIP-ID** or **X-HIU-ID** will be sent as part of header, not both.     \n',
    successStatus: 202,
    successDescription: 'Request accepted',
  })
  .input(PatientAuthConfirmResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05UsersAuthOnFetchModes = os
  .route({
    method: 'POST',
    path: '/v0.5/users/auth/on-fetch-modes',
    tags: ['user auth', 'cm facing'],
    summary: 'Identification result for a consent-manager user-id',
    description:
      'If a patient is found then **auth** attribute contains the supported modes for the specified purpose. \nOtherwise, error is raised for invalid requests or for non-existent id.\nNote in addition to the "Authorization" header, one of the following headers must be specified\n1. **X-HIU-ID** if the requester is HIU (identified from /auth/fetch-modes requester.id)\n2. **X-HIP-ID** if the requester is HIP (identified from /auth/fetch-modes requester.id)\n',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(PatientAuthModeQueryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05UsersAuthOnInit = os
  .route({
    method: 'POST',
    path: '/v0.5/users/auth/on-init',
    tags: ['user auth', 'cm facing'],
    summary: 'Response to user authentication initialization from HIP',
    description:
      "If the patient's id is valid, CM will return a transactionId as initialization of user auth. If the request is valid, then 'auth.mode' will convey how the authentication should be done. The authentication can be *mediated* or *direct*. For mediated authentication modes, HIP or HIU is epected to send over relevant code (OTP/token) or demographic info via subsequent API call to /auth/confirm. for direct authentication case, CM will notify requester through/users/auth/notify API. \n\n  1. **auth.mode** conveys whats the mode of authentication is, and what is expected from HIP/HIU in the subsequent /auth/confirm API call. Possible values \n      1. MOBILE_OTP - auth via OTP to registered mobile. Mediated. \n      2. AADHAAR_OTP - auth initiated with Aadhaar with OTP. Mediated. \n      3. DEMOGRAPHICS - auth initiated with demographic verification\n      4. DIRECT - for authentication directly with the patient. e.g. Mobile App, SMS. In this case, the HIP/HIU is not expected to call subsequent /auth/confirm call. CM will do direct authentication with the User (e.g. Mobile App, SMS etc) and will notify requester\n  2. **meta.expiry** conveys the expiry time of the token and the authentication session\n  3. **NOTE**, only one of **X-HIP-ID** or **X-HIU-ID** will be sent as part of header, not both. \n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n  \nThe error section in the body, represents the potential errors that may have occurred. Possible reasons:\n  1. Patient id is invalid\n",
    successStatus: 202,
    successDescription: 'Request accepted',
  })
  .input(PatientAuthInitResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05UsersAuthOnNotify = os
  .route({
    method: 'POST',
    path: '/v0.5/users/auth/on-notify',
    tags: ['user auth', 'hip facing', 'hiu facing'],
    summary: 'callback API by HIU/HIPs as acknowledgement of auth notification',
    description:
      'This API is called by HIU/HIPs to confirm acknowledgement for receipt of auth notification is case of DIRECT authentication. \n',
    successStatus: 202,
    successDescription: 'Request accepted',
  })
  .input(PatientAuthNotificationAcknowledgementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
