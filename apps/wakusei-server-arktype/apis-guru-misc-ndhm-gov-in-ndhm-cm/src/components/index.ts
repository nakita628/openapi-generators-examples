import { type } from 'arktype'

export const AuthConfirmIdentifierTypeSchema = type("'MOBILE'")

export type AuthConfirmIdentifierTypeSchema = typeof AuthConfirmIdentifierTypeSchema.infer

export const AuthConfirmIdentifierSchema = type({
  type: AuthConfirmIdentifierTypeSchema,
  value: 'string',
})

export type AuthConfirmIdentifierSchema = typeof AuthConfirmIdentifierSchema.infer

export const AuthenticationModeSchema = type(
  "'MOBILE_OTP' | 'DIRECT' | 'DEMOGRAPHICS' | 'AADHAAR_OTP'",
).describe(
  'Subjected to CM specific capability\n 1. MOBILE_OTP - for SMS OTP\n 2. DIRECT - for authentication directly with the patient. e.g. Mobile App, SMS\n 3. AADHAAR_OTP - for auth using OTP sent to Aadhaar number\n 4. DEMOGRAPHICS - for auth using demographic verification.\n',
)

export type AuthenticationModeSchema = typeof AuthenticationModeSchema.infer

export const CareContextDefinitionSchema = type({
  careContextReference: 'string',
  patientReference: 'string',
})

export type CareContextDefinitionSchema = typeof CareContextDefinitionSchema.infer

export const CareContextRepresentationSchema = type({
  display: 'string',
  referenceNumber: 'string',
})

export type CareContextRepresentationSchema = typeof CareContextRepresentationSchema.infer

export const ConsentAcknowledgementSchema = type({
  consentId: 'string',
  status: "'OK' | 'UNKNOWN'",
})

export type ConsentAcknowledgementSchema = typeof ConsentAcknowledgementSchema.infer

export const TimestampSchemaSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('Date time format in UTC, includes miliseconds YYYY-MM-DDThh:mm:ss.vZ')

export type TimestampSchemaSchema = typeof TimestampSchemaSchema.infer

export const ConsentFetchRequestSchema = type({
  consentId: 'string',
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
})

export type ConsentFetchRequestSchema = typeof ConsentFetchRequestSchema.infer

export const ConsentManagerPatientIDSchema = type({ id: 'string' })

export type ConsentManagerPatientIDSchema = typeof ConsentManagerPatientIDSchema.infer

export const HITypeEnumSchema = type(
  "'OPConsultation' | 'Prescription' | 'DischargeSummary' | 'DiagnosticReport'",
)

export type HITypeEnumSchema = typeof HITypeEnumSchema.infer

export const OrganizationRepresentationSchema = type({ id: 'string' })

export type OrganizationRepresentationSchema = typeof OrganizationRepresentationSchema.infer

export const PermissionSchema = type({
  accessMode: "'VIEW' | 'STORE' | 'QUERY' | 'STREAM'",
  dataEraseAt: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  dateRange: type({
    from: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    to: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  }),
  frequency: type({
    'repeats?': 'number.integer',
    'unit?': "'HOUR' | 'WEEK' | 'DAY' | 'MONTH' | 'YEAR'",
    'value?': 'number.integer',
  }),
})

export type PermissionSchema = typeof PermissionSchema.infer

export const UsePurposeSchema = type({
  code: type('string').describe('From the fixed set, documented at refUri'),
  'refUri?': 'string.url',
  text: 'string',
})

export type UsePurposeSchema = typeof UsePurposeSchema.infer

export const RequesterSchema = type({
  'identifier?': type({ 'system?': 'string', type: 'string', value: 'string' }),
  name: 'string',
})

export type RequesterSchema = typeof RequesterSchema.infer

export const ConsentRequestSchema = type({
  consent: type({
    'careContexts?': type(CareContextDefinitionSchema).array(),
    hiTypes: type(HITypeEnumSchema).array(),
    'hip?': type(OrganizationRepresentationSchema).and('unknown'),
    hiu: type(OrganizationRepresentationSchema).and('unknown'),
    patient: type(ConsentManagerPatientIDSchema).and('unknown'),
    permission: PermissionSchema,
    purpose: UsePurposeSchema,
    requester: RequesterSchema,
    consentNotificationUrl: 'unknown',
  }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request.'),
  timestamp: TimestampSchemaSchema,
})

export type ConsentRequestSchema = typeof ConsentRequestSchema.infer

export const ConsentRequestStatusRequestSchema = type({
  consentRequestId: 'string',
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
})

export type ConsentRequestStatusRequestSchema = typeof ConsentRequestStatusRequestSchema.infer

export const DateRangeSchema = type({
  from: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  to: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type DateRangeSchema = typeof DateRangeSchema.infer

export const ErrorSchema = type({ code: '1000 | 10001', message: 'string' })

export type ErrorSchema = typeof ErrorSchema.infer

export const ErrorResponseSchema = type({ 'error?': ErrorSchema })

export type ErrorResponseSchema = typeof ErrorResponseSchema.infer

export const RequestReferenceSchema = type({
  requestId: type('string.uuid').describe('the requestId that was passed'),
})

export type RequestReferenceSchema = typeof RequestReferenceSchema.infer

export const HIPConsentNotificationResponseSchema = type({
  'acknowledgement?': ConsentAcknowledgementSchema,
  'error?': ErrorSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIPConsentNotificationResponseSchema = typeof HIPConsentNotificationResponseSchema.infer

export const HIPHealthInformationRequestAcknowledgementSchema = type({
  'error?': ErrorSchema,
  'hiRequest?': type({ sessionStatus: "'ACKNOWLEDGED'", transactionId: 'string.uuid' }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIPHealthInformationRequestAcknowledgementSchema =
  typeof HIPHealthInformationRequestAcknowledgementSchema.infer

export const ConsentSchema = type({ id: 'string' })

export type ConsentSchema = typeof ConsentSchema.infer

export const KeyObjectSchema = type({
  expiry: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  keyValue: 'string',
  parameters: 'string',
})

export type KeyObjectSchema = typeof KeyObjectSchema.infer

export const KeyMaterialSchema = type({
  cryptoAlg: 'string',
  curve: 'string',
  dhPublicKey: KeyObjectSchema,
  nonce: 'string',
})

export type KeyMaterialSchema = typeof KeyMaterialSchema.infer

export const UuidSchemaSchema = type('string.uuid')

export type UuidSchemaSchema = typeof UuidSchemaSchema.infer

export const HIRequestSchema = type({
  hiRequest: type({
    consent: ConsentSchema,
    dataPushUrl: 'string',
    dateRange: DateRangeSchema,
    keyMaterial: KeyMaterialSchema,
  }),
  requestId: UuidSchemaSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIRequestSchema = typeof HIRequestSchema.infer

export const HIUConsentNotificationResponseSchema = type({
  'acknowledgement?': type(ConsentAcknowledgementSchema).array(),
  'error?': ErrorSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIUConsentNotificationResponseSchema = typeof HIUConsentNotificationResponseSchema.infer

export const HIUSubscriptionNotificationAcknowledgmentSchema = type({
  'acknowledgement?': type({ eventId: 'string', status: "'OK'" }),
  'error?': ErrorSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIUSubscriptionNotificationAcknowledgmentSchema =
  typeof HIUSubscriptionNotificationAcknowledgmentSchema.infer

export const HIUSubscriptionRequestNotificationAcknowledgementSchema = type({
  'acknowledgement?': type({ status: "'OK'", subscriptionRequestId: 'string' }),
  'error?': ErrorSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type HIUSubscriptionRequestNotificationAcknowledgementSchema =
  typeof HIUSubscriptionRequestNotificationAcknowledgementSchema.infer

export const HealthInformationNotificationSchema = type({
  notification: type({
    consentId: UuidSchemaSchema,
    doneAt: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
    notifier: type({ id: 'string', type: "'HIU' | 'HIP'" }),
    statusNotification: type({
      hipId: 'string',
      sessionStatus: "'TRANSFERRED' | 'FAILED'",
      'statusResponses?': type(
        type({
          careContextReference: 'string',
          'description?': 'string',
          hiStatus: "'DELIVERED' | 'OK' | 'ERRORED'",
        }),
      ).array(),
    }),
    transactionId: UuidSchemaSchema,
  }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request.'),
  timestamp: TimestampSchemaSchema,
})

export type HealthInformationNotificationSchema = typeof HealthInformationNotificationSchema.infer

export const HeartbeatResponseSchema = type({
  'error?': ErrorSchema,
  'status?': "'UP' | 'DOWN'",
  'timestamp?': TimestampSchemaSchema,
})

export type HeartbeatResponseSchema = typeof HeartbeatResponseSchema.infer

export const IdentifierTypeSchema = type("'MOBILE' | 'MR'")

export type IdentifierTypeSchema = typeof IdentifierTypeSchema.infer

export const IdentifierSchema = type({ type: IdentifierTypeSchema, value: 'string' })

export type IdentifierSchema = typeof IdentifierSchema.infer

export const MetaSchema = type({
  'communicationExpiry?': 'string',
  'communicationHint?': 'string',
  communicationMedium: "'MOBILE' | 'EMAIL'",
})

export type MetaSchema = typeof MetaSchema.infer

export const PatientGenderSchema = type("'M' | 'F' | 'O' | 'U'")

export type PatientGenderSchema = typeof PatientGenderSchema.infer

export const PatientDemographicSchema = type({
  dateOfBirth: type('string').describe('date of birth in YYYY-MM-DD format.'),
  gender: PatientGenderSchema,
  'identifier?': AuthConfirmIdentifierSchema,
  name: 'string',
}).describe('Demographic details must be same as registered')

export type PatientDemographicSchema = typeof PatientDemographicSchema.infer

export const PatientAuthConfirmRequestSchema = type({
  credential: type({ 'authCode?': 'string', 'demographic?': PatientDemographicSchema }).describe(
    'note, demographic details are only required for demographic verfication.',
  ),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
  transactionId: 'string',
})

export type PatientAuthConfirmRequestSchema = typeof PatientAuthConfirmRequestSchema.infer

export const PatientAuthPurposeSchema = type("'LINK' | 'KYC' | 'KYC_AND_LINK'").describe(
  'what is the purpose of user auth',
)

export type PatientAuthPurposeSchema = typeof PatientAuthPurposeSchema.infer

export const PatientAuthRequesterSchema = type({ id: 'string', type: "'HIP' | 'HIU'" }).describe(
  'identification of requester',
)

export type PatientAuthRequesterSchema = typeof PatientAuthRequesterSchema.infer

export const PatientAuthInitRequestSchema = type({
  query: type({
    'authMode?': AuthenticationModeSchema,
    id: type('string').describe('id  of the patient understood by the CM'),
    purpose: PatientAuthPurposeSchema,
    requester: PatientAuthRequesterSchema,
  }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
})

export type PatientAuthInitRequestSchema = typeof PatientAuthInitRequestSchema.infer

export const PatientAuthModeQueryRequestSchema = type({
  query: type({
    id: 'string',
    purpose: PatientAuthPurposeSchema,
    requester: type({ id: 'string', type: "'HIP' | 'HIU'" }),
  }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
})

export type PatientAuthModeQueryRequestSchema = typeof PatientAuthModeQueryRequestSchema.infer

export const PatientAuthNotificationAcknowledgementSchema = type({
  'acknowledgement?': type({ status: "'OK'" }),
  'error?': ErrorSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type PatientAuthNotificationAcknowledgementSchema =
  typeof PatientAuthNotificationAcknowledgementSchema.infer

export const PatientCareContextLinkSchema = type({
  accessToken: type('string').describe(
    'AccessToken fetched in the user auth process for the purpose specified',
  ),
  patient: type({
    careContexts: type(CareContextRepresentationSchema).array(),
    display: 'string',
    referenceNumber: type('string').describe('patient reference id at HIP'),
  }),
})

export type PatientCareContextLinkSchema = typeof PatientCareContextLinkSchema.infer

export const PatientCareContextLinkRequestSchema = type({
  link: PatientCareContextLinkSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
})

export type PatientCareContextLinkRequestSchema = typeof PatientCareContextLinkRequestSchema.infer

export const PatientRepresentationSchema = type({
  careContexts: type(CareContextRepresentationSchema).array(),
  display: 'string',
  'matchedBy?': type(IdentifierTypeSchema).array(),
  referenceNumber: 'string',
})

export type PatientRepresentationSchema = typeof PatientRepresentationSchema.infer

export const PatientDiscoveryResultSchema = type({
  'error?': ErrorSchema,
  'patient?': PatientRepresentationSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
  transactionId: 'string.uuid',
})

export type PatientDiscoveryResultSchema = typeof PatientDiscoveryResultSchema.infer

export const PatientIdentificationRequestSchema = type({
  query: type({
    patient: type({ id: 'string' }),
    requester: type({ id: 'string', type: "'HIU' | 'HIP'" }),
  }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  timestamp: TimestampSchemaSchema,
})

export type PatientIdentificationRequestSchema = typeof PatientIdentificationRequestSchema.infer

export const PatientLinkReferenceResultSchema = type({
  'error?': ErrorSchema,
  'link?': type({
    authenticationType: "'DIRECT' | 'MEDIATED'",
    'meta?': MetaSchema,
    referenceNumber: 'string',
  }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
  transactionId: UuidSchemaSchema,
})

export type PatientLinkReferenceResultSchema = typeof PatientLinkReferenceResultSchema.infer

export const PatientLinkResultSchema = type({
  'error?': ErrorSchema,
  'patient?': type({
    careContexts: type(CareContextRepresentationSchema).array(),
    display: 'string',
    referenceNumber: 'string',
  }),
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type PatientLinkResultSchema = typeof PatientLinkResultSchema.infer

export const ShareProfileAcknowledgementSchema = type({
  healthId: 'string',
  status: "'SUCCESS' | 'FAILURE'",
})

export type ShareProfileAcknowledgementSchema = typeof ShareProfileAcknowledgementSchema.infer

export const ShareProfileResultSchema = type({
  acknowledgement: ShareProfileAcknowledgementSchema,
  'error?': ErrorSchema,
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request'),
  resp: RequestReferenceSchema,
  timestamp: TimestampSchemaSchema,
})

export type ShareProfileResultSchema = typeof ShareProfileResultSchema.infer

export const SubscriptionCategorySchema = type("'LINK'")

export type SubscriptionCategorySchema = typeof SubscriptionCategorySchema.infer

export const SubscriptionPeriodSchema = type({
  from: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  to: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
})

export type SubscriptionPeriodSchema = typeof SubscriptionPeriodSchema.infer

export const SubscriptionRequestSchema = type({
  requestId: type('string.uuid').describe('a nonce, unique for each HTTP request.'),
  subscription: type({
    categories: type(SubscriptionCategorySchema).array(),
    'hips?': type(OrganizationRepresentationSchema).array(),
    hiu: OrganizationRepresentationSchema,
    patient: ConsentManagerPatientIDSchema,
    period: SubscriptionPeriodSchema,
    purpose: UsePurposeSchema,
  }),
  timestamp: TimestampSchemaSchema,
})

export type SubscriptionRequestSchema = typeof SubscriptionRequestSchema.infer
