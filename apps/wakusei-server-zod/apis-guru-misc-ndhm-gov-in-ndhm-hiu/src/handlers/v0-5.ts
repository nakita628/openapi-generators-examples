import { os } from '@orpc/server'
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

export const getV05WellKnownOpenidConfiguration = os
  .route({
    method: 'GET',
    path: '/v0.5/.well-known/openid-configuration',
    tags: ['Gateway'],
    summary: 'Get openid configuration',
  })
  .output(OpenIdConfigurationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV05Certs = os
  .route({
    method: 'GET',
    path: '/v0.5/certs',
    tags: ['Gateway'],
    summary: 'Get certs for JWT verification',
  })
  .output(CertsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05ConsentRequestsInit = os
  .route({
    method: 'POST',
    path: '/v0.5/consent-requests/init',
    tags: ['Gateway'],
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
    tags: ['consent flow'],
    summary: 'Response to consent request',
    description:
      'Result of consent request creation for a patient. **id** represents the consentrequest id created by CM. The result must contain either **id** or the **error** caused. <br/>\n  Reasons for error may be\n  * Invalid references (e.g patient id, hiu id), purpose, hiTypes, ranges, persmission\n',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(ConsentRequestInitResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05ConsentRequestsOnStatus = os
  .route({
    method: 'POST',
    path: '/v0.5/consent-requests/on-status',
    tags: ['consent flow'],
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
    tags: ['Gateway'],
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
    tags: ['Gateway'],
    summary: 'Get consent artefact',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(ConsentFetchRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05ConsentsHiuNotify = os
  .route({
    method: 'POST',
    path: '/v0.5/consents/hiu/notify',
    tags: ['consent flow'],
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
    tags: ['Gateway'],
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
    tags: ['consent flow'],
    summary: 'Result of fetch request for a consent artefact',
    description:
      'Must contain either consent or error. Possible reason of errors are \n1. consentId passed through /fetch is invalid\n',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(ConsentArtefactResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05HealthInformationCmRequest = os
  .route({
    method: 'POST',
    path: '/v0.5/health-information/cm/request',
    tags: ['Gateway'],
    summary: 'Health information data request',
    description:
      'Request for Health information against a consent id. CM would generate a transactionId against each consent and pass it as trnasaction context / correlation id to the HIP and also return the same to HIU via /on-request. \n',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(HIRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05HealthInformationHiuOnRequest = os
  .route({
    method: 'POST',
    path: '/v0.5/health-information/hiu/on-request',
    tags: ['data flow'],
    summary: 'Health information data request',
    description:
      'Callback API for acknowledgement of Health information request made by HIU. Gateway calls this API when request has validated for the specified  consent id. Either the **hiRequest** or **error** would be specified. If the health info request was valid, then the ***hiRequest.transactionId*** specifies the transaction context against which HIP would send over the data.  Possible cases of errors are\n  1. **Invalid consent artefact id**\n  2. **Consent has expired**\n  3. **Date ranges are invalid**\n',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(HIUHealthInformationRequestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05HealthInformationNotify = os
  .route({
    method: 'POST',
    path: '/v0.5/health-information/notify',
    tags: ['Gateway'],
    summary: 'Notifications corresponding to events during data flow',
    description:
      'API called by HIU and HIP during data-transfer.\n1. HIP on transfer of data would send **sessionStatus** - one of [TRANSFERRED, FAILED]\n2. HIP would also send **hiStatus** for each *careContextReference* - on of [DELIVERED, ERRORED]\n3. HIU on receipt of data would send **sessionStatus** - one of [TRANSFERRED, FAILED]. For example, FAILED when if data was not sent or if invalid data was sent\n4. HIU would also send **hiStatus** for each *careContextReference* - one of [OK, ERRORED]\n',
    successStatus: 204,
    successDescription: 'Notification is Accepted',
  })
  .input(HealthInformationNotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05HealthInformationTransfer = os
  .route({
    method: 'POST',
    path: '/v0.5/health-information/transfer',
    tags: ['data flow'],
    summary: 'health information transfer API',
    description:
      '**NOTE**: This API is actually the callback URL that is passed as **dataPushUrl** in the data request API - /v0.5/health-information/hip/request. This API is directly called by HIP Data Bridge and is not mediated via CM, and hence not routed through the Gateway. \n  1. This API should be implemented at HIU side. It maybe implemented by the Data Bridge representing the HIU. \n  2. Entry elements maybe ***content*** or ***link***, although for version 1, entry ***content*** is preferred. \n  3. Entry ***content*** (or even link reference content) must be encrypted by means of Elliptic-curve Diffie–Hellman Key Exchange, utilizing the HIU keymaterials that are passed through the data request API - /v0.5/health-information/hip/request. \n  4. Media contains the mimetype of content, and for v1, it is "application/fhir+json"\n  5. checksum is Md5 checksum of the data conent, before encryption\n  6. Please refer to the NDHM Sandbox documentation for the format of FHIR bundle that is passed through content \n',
    successStatus: 202,
    successDescription: 'Data accepted.',
  })
  .input(DataNotificationSchema)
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

export const postV05PatientsFind = os
  .route({
    method: 'POST',
    path: '/v0.5/patients/find',
    tags: ['Gateway'],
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
    tags: ['identification'],
    summary: 'Identification result for a consent-manager user-id',
    description:
      'If a patient is found then patient.name contains the patients name. \nOtherwise, patient is not provided, and possibly error is raised for invalid requests\nNote in addition to the "Authorization" header, one of the following headers must be specified\n1. specify **X-HIU-ID** if the requester is HIU (identified from /find requester.id)\n2. specify **X-HIP-ID** if the requester is HIP (identified from /find requester.id)\n',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(PatientIdentificationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05Sessions = os
  .route({ method: 'POST', path: '/v0.5/sessions', tags: ['Gateway'], summary: 'Get access token' })
  .input(SessionRequestSchema)
  .output(SessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05SubscriptionRequestsCmInit = os
  .route({
    method: 'POST',
    path: '/v0.5/subscription-requests/cm/init',
    tags: ['Gateway'],
    summary: 'Request for subscription',
    description:
      'creates a request for subscription. The subscription categories can be for care-contexts linkages or availability of data against existing care-contexts. Note that the requester must have HIU role',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(SubscriptionRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05SubscriptionRequestsHiuNotify = os
  .route({
    method: 'POST',
    path: '/v0.5/subscription-requests/hiu/notify',
    tags: ['subscriptions'],
    summary: 'Notification for subscription grant/deny/revoke',
    description:
      'This API is used by CM to notify a HIU to grant or deny a request for subscription, and also to notify that in case an existing subscription is revoked or expired. For notifying that a particular subscription request was GRANTED or DENIED, the **subscriptionRequestId** is passed. \n',
    successStatus: 202,
    successDescription: 'Request Accepted',
  })
  .input(SubscriptionApprovalNotificationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05SubscriptionRequestsHiuOnInit = os
  .route({
    method: 'POST',
    path: '/v0.5/subscription-requests/hiu/on-init',
    tags: ['subscriptions'],
    summary:
      'callback API for the /subscription-requests/cm/init to notify a HIU on acceptance/acknowledgement of the request for subscription.',
    description:
      'This callback API acknowledges the request for subscription from a HIU, and sends back a "id" that will be used when the patient/user approves or denies the subscription. \n',
    successStatus: 202,
    successDescription: 'Request Accepted.',
  })
  .input(HIUSubscriptionRequestReceiptSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05SubscriptionRequestsHiuOnNotify = os
  .route({
    method: 'POST',
    path: '/v0.5/subscription-requests/hiu/on-notify',
    tags: ['Gateway'],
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
    tags: ['subscriptions'],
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
    tags: ['Gateway'],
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
    tags: ['Gateway'],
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
    tags: ['Gateway'],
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
    tags: ['Gateway'],
    summary: 'Initialize authentication from HIP',
    description:
      'This API is called by HIPs to initiate authentication of users. A transactionId is retuned by the corresponding callback API for confirmation of user auth.\n  1. **NOTE**, only **KYC** purpose is applicable for HIU. Hence HIU should only sent KYC in **query.authMode** in the request\n',
    successStatus: 202,
    successDescription: 'Request accepted',
  })
  .input(PatientAuthInitRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05UsersAuthNotify = os
  .route({
    method: 'POST',
    path: '/v0.5/users/auth/notify',
    tags: ['user auth'],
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
    tags: ['user auth'],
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
    tags: ['user auth'],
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
    tags: ['user auth'],
    summary: 'Response to user authentication initialization from HIP',
    description:
      "If the patient's id is valid, CM will return a transactionId as initialization of user auth. If the request is valid, then 'auth.mode' will convey how the authentication should be done. The authentication can be *mediated* or *direct*. For mediated authentication modes, HIP or HIU is epected to send over relevant code (OTP/token) or demographic info via subsequent API call to /auth/confirm. for direct authentication case, CM will notify requester through/users/auth/notify API. \n\n  1. **auth.mode** conveys whats the mode of authentication is, and what is expected from HIP/HIU in the subsequent /auth/confirm API call. Possible values \n      1. MOBILE_OTP - auth via OTP to registered mobile. Mediated. \n      2. AADHAAR_OTP - auth initiated with Aadhaar with OTP. Mediated. \n      3. DEMOGRAPHICS - auth initiated with demographic verification\n      4. DIRECT - for authentication directly with the patient. e.g. Mobile App, SMS. In this case, the HIP/HIU is not expected to call subsequent /auth/confirm call. CM will do direct authentication with the User (e.g. Mobile App, SMS etc) and will notify requester\n  2. **meta.expiry** conveys the expiry time of the token and the authentication session\n  3. **NOTE**, only one of **X-HIP-ID** or **X-HIU-ID** will be sent as part of header, not both. \n  4. **NOTE**, only KYC purpose is applicable for HIU\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n\n  \nThe error section in the body, represents the potential errors that may have occurred. Possible reasons:\n  1. Patient id is invalid\n",
    successStatus: 202,
    successDescription: 'Request accepted',
  })
  .input(PatientAuthInitResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV05UsersAuthOnNotify = os
  .route({
    method: 'POST',
    path: '/v0.5/users/auth/on-notify',
    tags: ['Gateway'],
    summary: 'callback API by HIU/HIPs as acknowledgement of auth notification',
    description:
      'This API is called by HIU/HIPs to confirm acknowledgement for receipt of auth notification is case of DIRECT authentication. \n',
    successStatus: 202,
    successDescription: 'Request accepted',
  })
  .input(PatientAuthNotificationAcknowledgementSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
