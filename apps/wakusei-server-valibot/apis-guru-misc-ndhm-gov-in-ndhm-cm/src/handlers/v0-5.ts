import { os } from '@orpc/server'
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

export const postV05CareContextsOnDiscover = os
  .route({
    method: 'POST',
    path: '/v0.5/care-contexts/on-discover',
    tags: ['discovery'],
    summary: "Response to patient's account discovery request",
    description:
      'Result of patient care-context discovery request at HIP end. If a matching patient found with zero or more care contexts associated, it is specified as result attribute. If the prior discovery request, resulted in errors then it is specified in the error attribute. Reasons of errors can be \n  1. **more than one definitive match for the given request** \n  2. **no verified identifer was specified**\n',
    successStatus: 202,
    successDescription: 'Request accepted',
  })
  .input(PatientDiscoveryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05ConsentRequestsInit = os
  .route({
    method: 'POST',
    path: '/v0.5/consent-requests/init',
    tags: ['consent'],
    summary: 'Create consent request',
    description:
      'Creates a consent request to get data about a patient by HIU user. CM should call Gateway - ***/v0.5/consent-requests/on-init*** API with the consent-request-id',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(ConsentRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05ConsentRequestsStatus = os
  .route({
    method: 'POST',
    path: '/v0.5/consent-requests/status',
    tags: ['consent'],
    summary: 'Get consent request status',
    description:
      'Get status of consent request done previously. CM responds by calling Gateway API - ***/v0.5/consent-requests/on-status***',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(ConsentRequestStatusRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05ConsentsFetch = os
  .route({
    method: 'POST',
    path: '/v0.5/consents/fetch',
    tags: ['consent'],
    summary: 'Get consent artefact',
    description:
      'This API is called when a HIU makes a request to get a consent artefact. For response please refer to the Gateway ***/v0.5/consents/on-fetch***',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(ConsentFetchRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05ConsentsHipOnNotify = os
  .route({
    method: 'POST',
    path: '/v0.5/consents/hip/on-notify',
    tags: ['consent'],
    summary: 'Consent notification',
    description:
      'This API is called by HIP as acknowledgement to notification of consents, in cases of consent revocation and expiration, notified by CM earlier via Gateway API - ***/v0.5/consents/hip/notify***. \n',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(HIPConsentNotificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05ConsentsHiuOnNotify = os
  .route({
    method: 'POST',
    path: '/v0.5/consents/hiu/on-notify',
    tags: ['consent'],
    summary: 'Consent notification',
    description:
      'This API is called by HIU as acknowledgement to consent notifications, specifically for cases when consent is REVOKED or EXPIRED, notified by CM earlier via Gateway API - ***/v0.5/consents/hiu/notify***.\n',
    successStatus: 202,
    successDescription: 'Request Accepted.',
  })
  .input(HIUConsentNotificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05HealthInformationNotify = os
  .route({
    method: 'POST',
    path: '/v0.5/health-information/notify',
    tags: ['data flow'],
    summary: 'Notifications corresponding to events during data flow',
    description:
      'API called by HIU and HIP during data-transfer. \n1. HIP on transfer of data would send **sessionStatus** - one of [TRANSFERRED, FAILED]\n2. HIP would also send **hiStatus** for each *careContextReference* - on of [DELIVERED, ERRORED]\n3. HIU on receipt of data would send **sessionStatus** - one of [TRANSFERRED, FAILED]. For example, FAILED when if data was not sent or if invalid data was sent\n4. HIU would also send **hiStatus** for each *careContextReference* - one of [OK, ERRORED] \n',
    successStatus: 204,
    successDescription: 'Notification is Accepted',
  })
  .input(HealthInformationNotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05HealthInformationOnRequest = os
  .route({
    method: 'POST',
    path: '/v0.5/health-information/on-request',
    tags: ['data flow'],
    summary: 'Health information data request acknowledgement from HIP',
    description:
      'This API is called by HIP to acknowledge Health information request receipt. When HIU requests health information, CM generates a transactionId and makes a health information request to the HIP(s). HIPs acknowledgement to the health-information request is coveyed by this API. Either the **hiRequest** or **error** must be specified. **hiRequest** element returns the same transactionId as before with a status indicating that the request is acknowledged.  \n',
    successStatus: 202,
    successDescription: 'Request accepted.',
  })
  .input(HIPHealthInformationRequestAcknowledgementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05HealthInformationRequest = os
  .route({
    method: 'POST',
    path: '/v0.5/health-information/request',
    tags: ['data flow'],
    summary: 'Health information data request from HIU',
    description:
      'HIU request for Health information against a consent id. CM would generate a transactionId against each consent and pass it as trnasaction context / correlation id to the HIP and also return the same to HIU via Gateway API - ***/v0.5/health-information/cm/on-request***. \n',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(HIRequestSchema)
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

export const postV05LinksLinkAddContexts = os
  .route({
    method: 'POST',
    path: '/v0.5/links/link/add-contexts',
    tags: ['link'],
    summary: 'API for HIP initiated care-context linking for patient',
    description:
      'API to submit care-context to CM for HIP initiated linking. The API must accompany the "accessToken" fetched in the users/auth process.  \n  1. subsequent usage for accessToken may be invalid if it was meant for one-time usage or if it expired\n',
    successStatus: 202,
    successDescription: 'accepted',
  })
  .input(PatientCareContextLinkRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05LinksLinkOnConfirm = os
  .route({
    method: 'POST',
    path: '/v0.5/links/link/on-confirm',
    tags: ['link'],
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
    tags: ['link'],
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
    tags: ['identification'],
    summary: 'Identify a patient by her consent-manager user-id',
    description:
      'This API is meant for identify to patient given her consent-manager-user-id. CM subsequently makes the /on-find Gateway API call with results. \n',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(PatientIdentificationRequestSchema)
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

export const postV05SubscriptionRequestsCmInit = os
  .route({
    method: 'POST',
    path: '/v0.5/subscription-requests/cm/init',
    tags: ['subscriptions'],
    summary: 'Request for subscription',
    description:
      'creates a request for subscription. The subscription categories can be for care-contexts linkages or availability of data against existing care-contexts. Note that the requester must have HIU role',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(SubscriptionRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05SubscriptionRequestsHiuOnNotify = os
  .route({
    method: 'POST',
    path: '/v0.5/subscription-requests/hiu/on-notify',
    tags: ['subscriptions'],
    summary:
      'Callback API for /subscription-requests/hiu/notify to acknowledge receipt of notification.',
    description:
      'This API is called by HIU as acknowledgement to subscription request relevant notifications. \n',
    successStatus: 202,
    successDescription: 'Request Accepted.',
  })
  .input(HIUSubscriptionRequestNotificationAcknowledgementSchema)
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
    tags: ['user auth'],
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
    tags: ['user auth', 'hip facing'],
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
    tags: ['user auth'],
    summary: 'Initialize authentication from HIP',
    description:
      'This API is called by HIPs to initiate authentication of users. A transactionId is retuned by the corresponding callback API for confirmation of user auth.\n',
    successStatus: 202,
    successDescription: 'Request accepted',
  })
  .input(PatientAuthInitRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05UsersAuthOnNotify = os
  .route({
    method: 'POST',
    path: '/v0.5/users/auth/on-notify',
    tags: ['user auth', 'hip facing', 'hiu facing'],
    summary:
      'callback API from HIU/HIPs as acknowledgement of auth notification (in case of DIRECT auth)',
    description:
      'This API is called by HIU/HIPs to confirm acknowledgement for receipt of auth notification is case of DIRECT authentication. \n',
    successStatus: 202,
    successDescription: 'Request accepted',
  })
  .input(PatientAuthNotificationAcknowledgementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
