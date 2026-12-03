import { type } from 'arktype'

export const BusinessVerificationStatusSchema = type(
  "'VERIFIED' | 'UNVERIFIED' | 'PENDING' | 'REJECTED'",
).describe('Verification status of the connected client business')

export type BusinessVerificationStatusSchema = typeof BusinessVerificationStatusSchema.infer

export const BusinessStatusSchema = type(
  "'ACTIVE' | 'INACTIVE' | 'SUSPENDED' | 'PENDING_APPROVAL'",
).describe('Current status of the connected client business')

export type BusinessStatusSchema = typeof BusinessStatusSchema.infer

export const ConnectedClientBusinessSchema = type({
  id: type('string').describe('Unique identifier for the connected client business'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Name of the connected client business'),
  'verification_status?': BusinessVerificationStatusSchema,
  'business_status?': BusinessStatusSchema,
  'created_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the business connection was created'),
  'updated_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the business connection was last updated'),
}).describe('Connected client business information and configuration')

export type ConnectedClientBusinessSchema = typeof ConnectedClientBusinessSchema.infer

export const CursorPagingSchema = type({
  'cursors?': type({
    'before?': type('string').describe('Cursor pointing to the start of the page of data'),
    'after?': type('string').describe('Cursor pointing to the end of the page of data'),
  }),
  'previous?': type('string').describe('URL for the previous page of results'),
  'next?': type('string').describe('URL for the next page of results'),
}).describe('Cursor-based pagination information')

export type CursorPagingSchema = typeof CursorPagingSchema.infer

export const ConnectedClientBusinessesResponseSchema = type({
  'data?': type(ConnectedClientBusinessSchema)
    .array()
    .describe('Array of connected client businesses'),
  'paging?': CursorPagingSchema,
}).describe('Response containing list of connected client businesses')

export type ConnectedClientBusinessesResponseSchema =
  typeof ConnectedClientBusinessesResponseSchema.infer

export const GraphAPIErrorSchema = type({
  error: type({
    message: type('string').describe('Human-readable error message'),
    type: type('string').describe('Error category type'),
    code: type('number.integer').describe('Numeric error code'),
    'error_subcode?': type('number.integer').describe('More specific error subcode when available'),
    'fbtrace_id?': type('string').describe(
      'Unique identifier for debugging and support requests with Meta',
    ),
    'is_transient?': type('boolean').describe(
      'Indicates whether this error is temporary and the request should be retried',
    ),
    'error_user_title?': type('string').describe('User-friendly error title for display purposes'),
    'error_user_msg?': type('string').describe('User-friendly error message for display purposes'),
  }),
}).describe('Standard Graph API error response')

export type GraphAPIErrorSchema = typeof GraphAPIErrorSchema.infer

export const WhatsAppBusinessAccountConfigurablePermissionTaskSchema = type("'MESSAGING'").describe(
  'Configurable permission tasks for WhatsApp Business Account access in Multi-Partner Solutions.\nCurrently only MESSAGING permission is configurable through this API.\n',
)

export type WhatsAppBusinessAccountConfigurablePermissionTaskSchema =
  typeof WhatsAppBusinessAccountConfigurablePermissionTaskSchema.infer

export const WhatsAppBusinessSolutionCreateRequestSchema = type({
  owner_permissions: type(type(WhatsAppBusinessAccountConfigurablePermissionTaskSchema).array())
    .and(type('unknown[] <= 1'))
    .describe(
      'Configurable permissions granted to the solution owner app. Currently supports\nonly MESSAGING permission. Use empty array if owner should not have configurable permissions.\n',
    ),
  partner_app_id: type('string')
    .and(/^[0-9]+$/)
    .describe(
      'Facebook Application ID of the partner app that will participate in this solution.\nMust be a valid application ID accessible to the requesting entity.\n',
    ),
  partner_permissions: type(type(WhatsAppBusinessAccountConfigurablePermissionTaskSchema).array())
    .and(type('unknown[] <= 1'))
    .describe(
      'Configurable permissions granted to the partner app. Currently supports\nonly MESSAGING permission. Use empty array if partner should not have configurable permissions.\n',
    ),
  solution_name: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 75 || ctx.mustBe('at most 75 characters'))
    .describe(
      'Human-readable name for the Multi-Partner Solution. Used for identification\nand management purposes in partner dashboards and solution management interfaces.\n',
    ),
}).describe('Request payload for creating a Multi-Partner Solution')

export type WhatsAppBusinessSolutionCreateRequestSchema =
  typeof WhatsAppBusinessSolutionCreateRequestSchema.infer

export const WhatsAppBusinessSolutionCreateResponseSchema = type({
  solution_id: type('string')
    .and(/^[0-9]+$/)
    .describe(
      'Unique identifier for the newly created Multi-Partner Solution.\nUse this ID for subsequent solution management operations.\n',
    ),
}).describe('Successful response containing the created solution identifier')

export type WhatsAppBusinessSolutionCreateResponseSchema =
  typeof WhatsAppBusinessSolutionCreateResponseSchema.infer

export const GraphAPIError1Schema = type({
  error: type({
    message: type('string').describe('Human-readable error message describing the issue'),
    type: type('string').describe('Error type classification for programmatic handling'),
    code: type('number.integer').describe('Numeric error code for specific error identification'),
    'error_subcode?': type('number.integer').describe(
      'More specific error subcode when applicable',
    ),
    'fbtrace_id?': type('string').describe('Facebook trace ID for debugging and support purposes'),
    'is_transient?': type('boolean').describe(
      'Indicates whether this error is temporary and the request should be retried',
    ),
    'error_user_title?': type('string').describe('User-friendly error title for display purposes'),
    'error_user_msg?': type('string').describe('User-friendly error message for display purposes'),
  }),
}).describe('Standard Graph API error response structure')

export type GraphAPIError1Schema = typeof GraphAPIError1Schema.infer

export const WhatsAppBusinessSolutionStatusSchema = type(
  "'DRAFT' | 'INITIATED' | 'ACTIVE' | 'REJECTED' | 'DEACTIVATED'",
).describe('Current effective status of the Multi-Partner Solution')

export type WhatsAppBusinessSolutionStatusSchema = typeof WhatsAppBusinessSolutionStatusSchema.infer

export const WhatsAppBusinessSolutionPendingStatusSchema = type(
  "'PENDING_ACTIVATION' | 'PENDING_DEACTIVATION' | 'NONE'",
).describe('Status of any pending solution status transition requests')

export type WhatsAppBusinessSolutionPendingStatusSchema =
  typeof WhatsAppBusinessSolutionPendingStatusSchema.infer

export const ApplicationNodeSchema = type({
  'id?': type('string').describe('Unique identifier for the Meta application'),
  'name?': type('string').describe('Name of the Meta application'),
}).describe('Meta application that owns the Multi-Partner Solution')

export type ApplicationNodeSchema = typeof ApplicationNodeSchema.infer

export const WhatsAppBusinessAccountPermissionTaskSchema = type(
  "'MANAGE' | 'DEVELOP' | 'MANAGE_TEMPLATES' | 'MANAGE_PHONE' | 'VIEW_COST' | 'MANAGE_EXTENSIONS' | 'VIEW_PHONE_ASSETS' | 'MANAGE_PHONE_ASSETS' | 'VIEW_TEMPLATES' | 'VIEW_INSIGHTS' | 'RECEIVE_INCOMING_MESSAGES' | 'MANAGE_BILLING' | 'MANAGE_USERS' | 'MESSAGING' | 'FULL_CONTROL'",
).describe('Granular permission tasks for WhatsApp Business Account access')

export type WhatsAppBusinessAccountPermissionTaskSchema =
  typeof WhatsAppBusinessAccountPermissionTaskSchema.infer

export const WhatsAppBusinessSolutionSchema = type({
  id: type('string').describe('Unique identifier for the Multi-Partner Solution'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 75 || ctx.mustBe('at most 75 characters'))
    .describe('Human-readable name of the Multi-Partner Solution'),
  status: WhatsAppBusinessSolutionStatusSchema,
  status_for_pending_request: WhatsAppBusinessSolutionPendingStatusSchema,
  'owner_app?': ApplicationNodeSchema,
  'owner_permissions?': type(WhatsAppBusinessAccountPermissionTaskSchema)
    .array()
    .describe('List of WhatsApp Business Account permissions granted to the solution owner'),
}).describe('Multi-Partner Solution details and configuration')

export type WhatsAppBusinessSolutionSchema = typeof WhatsAppBusinessSolutionSchema.infer

export const WhatsAppBusinessSolutionApplicationRoleSchema = type("'OWNER' | 'PARTNER'").describe(
  'Role of the application in relation to the Multi-Partner Solution',
)

export type WhatsAppBusinessSolutionApplicationRoleSchema =
  typeof WhatsAppBusinessSolutionApplicationRoleSchema.infer

export const WhatsAppBusinessSolutionsResponseSchema = type({
  'data?': type(WhatsAppBusinessSolutionSchema)
    .array()
    .describe('Array of Multi-Partner Solutions'),
  'paging?': CursorPagingSchema,
}).describe('Response containing list of Multi-Partner Solutions with pagination')

export type WhatsAppBusinessSolutionsResponseSchema =
  typeof WhatsAppBusinessSolutionsResponseSchema.infer

export const CursorPaging1Schema = type({
  'cursors?': type({
    'before?': type('string').describe(
      'Cursor pointing to the start of the page of data that has been returned',
    ),
    'after?': type('string').describe(
      'Cursor pointing to the end of the page of data that has been returned',
    ),
  }),
  'previous?': type('string').describe('Graph API endpoint URL for the previous page of data'),
  'next?': type('string').describe('Graph API endpoint URL for the next page of data'),
}).describe('Cursor-based pagination information')

export type CursorPaging1Schema = typeof CursorPaging1Schema.infer

export const AddPhoneNumbersRequestSchema = type({
  phone_number: type('string').describe(
    'Phone number to add to the business account. Accepts E.164 format or formatted numbers\nwith spaces, hyphens, and parentheses (e.g., +1234567890, +1 (631) 555-1000, +1-631-555-1000).\nThe phone number will be normalized and validated by the endpoint.\n',
  ),
}).describe('Request payload for adding a phone number to a business account')

export type AddPhoneNumbersRequestSchema = typeof AddPhoneNumbersRequestSchema.infer

export const AddPhoneNumbersResponseSchema = type({
  id: type('string').describe(
    'Unique identifier for the preverified phone number entity that was created',
  ),
}).describe('Response containing the ID of the successfully added phone number')

export type AddPhoneNumbersResponseSchema = typeof AddPhoneNumbersResponseSchema.infer

export const PhoneNumberVerificationStatusSchema = type(
  "'VERIFIED' | 'PENDING' | 'FAILED' | 'EXPIRED'",
).describe('Current verification status of the pre-verified phone number')

export type PhoneNumberVerificationStatusSchema = typeof PhoneNumberVerificationStatusSchema.infer

export const PhoneNumberAvailabilityStatusSchema = type(
  "'AVAILABLE' | 'IN_USE' | 'RESERVED' | 'UNAVAILABLE'",
).describe('Current availability status of the pre-verified phone number')

export type PhoneNumberAvailabilityStatusSchema = typeof PhoneNumberAvailabilityStatusSchema.infer

export const WhatsAppBusinessFeatureSchema = type(
  "'MESSAGING' | 'BUSINESS_PROFILE' | 'WEBHOOKS' | 'TEMPLATES' | 'ANALYTICS' | 'COMMERCE' | 'FLOWS'",
).describe('WhatsApp Business features supported by the phone number')

export type WhatsAppBusinessFeatureSchema = typeof WhatsAppBusinessFeatureSchema.infer

export const PreVerifiedPhoneNumberSchema = type({
  id: type('string').describe('Unique identifier for the pre-verified phone number'),
  display_phone_number: type('string').describe('Formatted display version of the phone number'),
  'country_prefix?': type('number.integer >= 1 & number.integer <= 999').describe(
    'Country code prefix for the phone number',
  ),
  verification_status: PhoneNumberVerificationStatusSchema,
  'availability_status?': PhoneNumberAvailabilityStatusSchema,
  'created_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the phone number was pre-verified'),
  'last_updated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the phone number information was last updated'),
  'supported_features?': type(WhatsAppBusinessFeatureSchema)
    .array()
    .describe('List of WhatsApp Business features supported by this phone number'),
  'country_code?': type('string')
    .and(/^[A-Z]{2}$/)
    .describe('ISO 3166-1 alpha-2 country code for the phone number'),
  'region?': type('string').describe('Geographic region or area for the phone number'),
}).describe('Pre-verified phone number details and status information')

export type PreVerifiedPhoneNumberSchema = typeof PreVerifiedPhoneNumberSchema.infer

export const PreVerifiedPhoneNumbersResponseSchema = type({
  data: type(PreVerifiedPhoneNumberSchema).array().describe('List of pre-verified phone numbers'),
  'paging?': CursorPagingSchema,
}).describe('Response containing list of pre-verified phone numbers')

export type PreVerifiedPhoneNumbersResponseSchema =
  typeof PreVerifiedPhoneNumbersResponseSchema.infer

export const CursorPaging2Schema = type({
  'cursors?': type({
    'before?': type('string').describe(
      'Cursor pointing to the start of the page of data that has been returned',
    ),
    'after?': type('string').describe(
      'Cursor pointing to the end of the page of data that has been returned',
    ),
  }),
  'next?': type('string').describe('Graph API endpoint URL for the next page of results'),
  'previous?': type('string').describe('Graph API endpoint URL for the previous page of results'),
}).describe('Cursor-based pagination information')

export type CursorPaging2Schema = typeof CursorPaging2Schema.infer

export const AccountReviewStatusSchema = type(
  "'APPROVED' | 'PENDING' | 'REJECTED' | 'RESTRICTED'",
).describe('Review status of the WhatsApp Business Account')

export type AccountReviewStatusSchema = typeof AccountReviewStatusSchema.infer

export const OwnershipTypeSchema = type("'SELF_OWNED' | 'CLIENT_OWNED' | 'AGENCY_OWNED'").describe(
  'Type of ownership for the WhatsApp Business Account',
)

export type OwnershipTypeSchema = typeof OwnershipTypeSchema.infer

export const SubscribedAppSchema = type({
  'id?': type('string').describe('Application ID'),
  'name?': type('string').describe('Application name'),
}).describe('Application subscribed to the WABA')

export type SubscribedAppSchema = typeof SubscribedAppSchema.infer

export const OnBehalfOfBusinessInfoSchema = type({
  'id?': type('string').describe('Business ID'),
  'name?': type('string').describe('Business name'),
}).describe('Information about the business on whose behalf the WABA operates')

export type OnBehalfOfBusinessInfoSchema = typeof OnBehalfOfBusinessInfoSchema.infer

export const BusinessScheduleSchema = type({
  'day_of_week?':
    "'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
  'open_time?': type('string')
    .and(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .describe('Opening time in HH:MM format'),
  'close_time?': type('string')
    .and(/^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/)
    .describe('Closing time in HH:MM format'),
}).describe('Business hours schedule information')

export type BusinessScheduleSchema = typeof BusinessScheduleSchema.infer

export const DCCConfigSchema = type({
  'enabled?': type('boolean').describe('Whether DCC is enabled'),
  'policy_url?': type('string').describe('URL to the DCC policy'),
}).describe('Data and Content Control configuration')

export type DCCConfigSchema = typeof DCCConfigSchema.infer

export const MessageTemplateSchema = type({
  'id?': type('string').describe('Template ID'),
  'name?': type('string').describe('Template name'),
  'status?': "'APPROVED' | 'PENDING' | 'REJECTED' | 'DISABLED'",
}).describe('Message template information')

export type MessageTemplateSchema = typeof MessageTemplateSchema.infer

export const PhoneNumberSchema = type({
  'id?': type('string').describe('Phone number ID'),
  'display_phone_number?': type('string').describe('Formatted phone number for display'),
  'verified_name?': type('string').describe('Verified business name for the phone number'),
}).describe('Phone number associated with the WABA')

export type PhoneNumberSchema = typeof PhoneNumberSchema.infer

export const WhatsAppBusinessAccountSchema = type({
  id: type('string').describe('Unique identifier for the WhatsApp Business Account'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Human-readable name of the WhatsApp Business Account'),
  'account_review_status?': AccountReviewStatusSchema,
  'purchase_order_number?': type('string').describe(
    'Purchase order number associated with the account',
  ),
  'audiences?': type('string[]').describe('List of audience segments associated with the account'),
  'ownership_type?': OwnershipTypeSchema,
  'subscribed_apps?': type(SubscribedAppSchema)
    .array()
    .describe('List of applications subscribed to this WABA'),
  'business_verification_status?': BusinessVerificationStatusSchema,
  'country?': type('string')
    .and(/^[A-Z]{2}$/)
    .describe('Country code where the WABA is registered'),
  'currency?': type('string')
    .and(/^[A-Z]{3}$/)
    .describe('Currency code for the WABA'),
  'timezone_id?': type('string').describe('Timezone identifier for the WABA'),
  'on_behalf_of_business_info?': OnBehalfOfBusinessInfoSchema,
  'schedules?': type(BusinessScheduleSchema)
    .array()
    .describe('Business hours and scheduling information'),
  'is_enabled_for_insights?': type('boolean').describe(
    'Whether insights are enabled for this WABA',
  ),
  'dcc_config?': DCCConfigSchema,
  'message_templates?': type(MessageTemplateSchema)
    .array()
    .describe('Message templates associated with the WABA'),
  'phone_numbers?': type(PhoneNumberSchema)
    .array()
    .describe('Phone numbers associated with the WABA'),
}).describe('WhatsApp Business Account details and configuration')

export type WhatsAppBusinessAccountSchema = typeof WhatsAppBusinessAccountSchema.infer

export const BusinessVerificationStatus1Schema = type(
  "'VERIFIED' | 'UNVERIFIED' | 'PENDING' | 'REJECTED'",
).describe('Verification status of the business associated with the WABA')

export type BusinessVerificationStatus1Schema = typeof BusinessVerificationStatus1Schema.infer

export const ClientWhatsAppBusinessAccountsResponseSchema = type({
  'data?': type(WhatsAppBusinessAccountSchema)
    .array()
    .describe('Array of client WhatsApp Business Accounts'),
  'paging?': CursorPagingSchema,
}).describe('Response containing list of client WhatsApp Business Accounts')

export type ClientWhatsAppBusinessAccountsResponseSchema =
  typeof ClientWhatsAppBusinessAccountsResponseSchema.infer

export const CursorPaging3Schema = type({
  'cursors?': type({
    'before?': type('string').describe('Cursor pointing to the start of the page of data'),
    'after?': type('string').describe('Cursor pointing to the end of the page of data'),
  }),
  'previous?': type('string').describe('URL for the previous page of results'),
  'next?': type('string').describe('URL for the next page of results'),
}).describe('Cursor-based pagination information')

export type CursorPaging3Schema = typeof CursorPaging3Schema.infer

export const MMLiteOnboardingRequestSchema = type({
  request_id: type('string').describe('Unique identifier for the MM Lite onboarding request'),
}).describe('MM Lite onboarding request details')

export type MMLiteOnboardingRequestSchema = typeof MMLiteOnboardingRequestSchema.infer

export const WhatsAppBusinessAccount1Schema = type({
  id: type('string').describe('Unique identifier for the WhatsApp Business Account'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Human-readable name of the WhatsApp Business Account'),
  message_template_namespace: type('string').describe(
    'Namespace identifier for message templates associated with this account',
  ),
  timezone_id: type('string').describe('Timezone identifier for the WhatsApp Business Account'),
}).describe('WhatsApp Business Account owned by the business')

export type WhatsAppBusinessAccount1Schema = typeof WhatsAppBusinessAccount1Schema.infer

export const WhatsAppBusinessTypeSchema = type("'ENTERPRISE' | 'SMB'").describe(
  'Type of WhatsApp Business Account',
)

export type WhatsAppBusinessTypeSchema = typeof WhatsAppBusinessTypeSchema.infer

export const WhatsAppBusinessAccountOnboardingFilterSchema = type(
  "'ONBOARDED' | 'NOT_ONBOARDED' | 'ALL'",
).describe('Filter for accounts based on onboarding status')

export type WhatsAppBusinessAccountOnboardingFilterSchema =
  typeof WhatsAppBusinessAccountOnboardingFilterSchema.infer

export const WhatsAppBusinessAccountsConnectionSchema = type({
  data: type(WhatsAppBusinessAccountSchema)
    .array()
    .describe('Array of owned WhatsApp Business Account records'),
  'paging?': CursorPagingSchema,
}).describe('Paginated collection of owned WhatsApp Business Accounts')

export type WhatsAppBusinessAccountsConnectionSchema =
  typeof WhatsAppBusinessAccountsConnectionSchema.infer

export const CursorPaging4Schema = type({
  'cursors?': type({
    'before?': type('string').describe(
      'Cursor pointing to the start of the page of data that has been returned',
    ),
    'after?': type('string').describe(
      'Cursor pointing to the end of the page of data that has been returned',
    ),
  }),
  'next?': type('string').describe('URL for the next page of results'),
  'previous?': type('string').describe('URL for the previous page of results'),
}).describe('Cursor-based pagination information')

export type CursorPaging4Schema = typeof CursorPaging4Schema.infer

export const PreVerifiedPhoneNumberShareRequestSchema = type({
  preverified_id: type('string')
    .and(/^[0-9]+$/)
    .describe(
      'Unique identifier of the pre-verified phone number to be shared.\nMust be a valid phone number ID that the requesting business owns or has sharing rights to.\n',
    ),
  partner_business_id: type('string')
    .and(/^[0-9]+$/)
    .describe(
      'Business ID of the partner business that will receive access to the pre-verified phone number.\nMust be a valid business entity accessible to the requesting app.\n',
    ),
}).describe('Request payload for sharing a pre-verified phone number with another business')

export type PreVerifiedPhoneNumberShareRequestSchema =
  typeof PreVerifiedPhoneNumberShareRequestSchema.infer

export const PreVerifiedPhoneNumberPermissionSchema = type(
  "'MESSAGING' | 'VIEW_DETAILS' | 'MANAGE_SETTINGS' | 'VIEW_ANALYTICS' | 'MANAGE_WEBHOOKS'",
).describe('Specific permissions that can be granted for shared pre-verified phone numbers')

export type PreVerifiedPhoneNumberPermissionSchema =
  typeof PreVerifiedPhoneNumberPermissionSchema.infer

export const PreVerifiedPhoneNumberShareResponseSchema = type({
  success: type('boolean').describe('Indicates whether the sharing operation was successful'),
}).describe('Response containing details of the successful phone number sharing operation')

export type PreVerifiedPhoneNumberShareResponseSchema =
  typeof PreVerifiedPhoneNumberShareResponseSchema.infer

export const SharingStatusSchema = type("'ACTIVE' | 'PENDING' | 'EXPIRED' | 'REVOKED'").describe(
  'Current status of the phone number sharing relationship',
)

export type SharingStatusSchema = typeof SharingStatusSchema.infer

export const SharedPreVerifiedPhoneNumberSchema = type({
  'id?': type('string').describe('Unique identifier for the pre-verified phone number'),
  'display_phone_number?': type('string').describe('Formatted display version of the phone number'),
  'country_prefix?': type('number.integer >= 1 & number.integer <= 999').describe(
    'Country code prefix for the phone number',
  ),
  'verification_status?': type("'VERIFIED' | 'PENDING' | 'FAILED'").describe(
    'Current verification status of the phone number',
  ),
}).describe('Details of the shared pre-verified phone number')

export type SharedPreVerifiedPhoneNumberSchema = typeof SharedPreVerifiedPhoneNumberSchema.infer

export const BusinessSummarySchema = type({
  'id?': type('string').describe('Unique identifier for the business'),
  'name?': type('string').describe('Name of the business'),
  'verification_status?': type("'VERIFIED' | 'UNVERIFIED' | 'PENDING'").describe(
    'Business verification status',
  ),
}).describe('Summary information about a business entity')

export type BusinessSummarySchema = typeof BusinessSummarySchema.infer

export const BlockedUserSchema = type({ 'messaging_product?': 'string', 'wa_id?': 'string' })

export type BlockedUserSchema = typeof BlockedUserSchema.infer

export const PaginationCursorsSchema = type({ 'after?': 'string', 'before?': 'string' })

export type PaginationCursorsSchema = typeof PaginationCursorsSchema.infer

export const PagingSchema = type({ 'cursors?': PaginationCursorsSchema })

export type PagingSchema = typeof PagingSchema.infer

export const GetBlockedUsersDataSchema = type({
  'data?': type(BlockedUserSchema).array(),
  'paging?': PagingSchema,
})

export type GetBlockedUsersDataSchema = typeof GetBlockedUsersDataSchema.infer

export const BlockedUserOperationSchema = type({ 'input?': 'string', 'wa_id?': 'string' })

export type BlockedUserOperationSchema = typeof BlockedUserOperationSchema.infer

export const BlockUsersResultSchema = type({
  'added_users?': type(BlockedUserOperationSchema).array(),
})

export type BlockUsersResultSchema = typeof BlockUsersResultSchema.infer

export const UnblockUsersResultSchema = type({
  'removed_users?': type(BlockedUserOperationSchema).array(),
})

export type UnblockUsersResultSchema = typeof UnblockUsersResultSchema.infer

export const BlockUsersDataSchema = type({
  'block_users?': BlockUsersResultSchema,
  'messaging_product?': 'string',
})

export type BlockUsersDataSchema = typeof BlockUsersDataSchema.infer

export const UnblockUsersDataSchema = type({
  'block_users?': UnblockUsersResultSchema,
  'messaging_product?': 'string',
})

export type UnblockUsersDataSchema = typeof UnblockUsersDataSchema.infer

export const CallPermissionCheckResponsePayloadSchema = type({
  messaging_product: type('string').describe('Messaging product'),
  permission: type({
    status: type("'granted' | 'pending' | 'denied' | 'expired'").describe(
      'Current permission status for calling this user',
    ),
    'expiration_time?': type('bigint | number.integer')
      .or(/^-?\d+$/)
      .pipe((data) => BigInt(data))
      .narrow(
        (data, ctx) =>
          (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
      )
      .describe('Unix timestamp when the permission expires (if applicable)'),
  }).describe('Call permission details'),
  'actions?': type(
    type({
      action_name: type("'start_call' | 'send_call_permission_request'").describe(
        'Name of the action',
      ),
      can_perform_action: type('boolean').describe('Whether the business can perform this action'),
      'limits?': type(
        type({
          time_period: type('string').describe('Time period for the limit'),
          current_usage: type('number.integer').describe('Current usage count'),
          max_allowed: type('number.integer').describe('Maximum allowed usage'),
          'limit_expiration_time?': type('bigint | number.integer')
            .or(/^-?\d+$/)
            .pipe((data) => BigInt(data))
            .narrow(
              (data, ctx) =>
                (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                ctx.mustBe('an int64'),
            )
            .describe('Unix timestamp when the limit resets'),
        }),
      )
        .array()
        .describe('Rate limits for this action'),
    }),
  )
    .array()
    .describe('Available actions and their restrictions'),
})

export type CallPermissionCheckResponsePayloadSchema =
  typeof CallPermissionCheckResponsePayloadSchema.infer

export const CallRequestPayloadSchema = type({
  messaging_product: type('string').describe('Messaging product'),
  to: type('string').describe('The number being called (callee)'),
  action: type("'connect' | 'pre_accept' | 'accept' | 'reject' | 'terminate'").describe(
    'The action being taken on the given call ID',
  ),
  'session?': type({
    sdp_type: type("'offer' | 'answer'").describe(
      'SDP type - "offer" for connect action, "answer" for accept action',
    ),
    sdp: type('string').describe(
      'The SDP info of the device on the other end of the call. The SDP must be compliant with RFC 8866',
    ),
  }).describe('Contains the session description protocol (SDP) type and description language'),
  'biz_opaque_callback_data?': type('string')
    .narrow((data, ctx) => [...data].length <= 512 || ctx.mustBe('at most 512 characters'))
    .describe(
      'An arbitrary string you can pass in that is useful for tracking and logging purposes. Any app subscribed to the "calls" webhook field on your WhatsApp Business Account can receive this string, as it is included in the calls object within the subsequent Call Terminate Webhook payload. Cloud API does not process this field. Maximum 512 characters\n',
    ),
})

export type CallRequestPayloadSchema = typeof CallRequestPayloadSchema.infer

export const CallTerminateRequestPayloadSchema = type({
  messaging_product: type('string').describe('Messaging product'),
  call_id: type('string').describe('The WhatsApp call ID'),
  action: type("'terminate'").describe('Action to terminate the call'),
})

export type CallTerminateRequestPayloadSchema = typeof CallTerminateRequestPayloadSchema.infer

export const CallResponsePayloadSchema = type({
  'messaging_product?': 'string',
  'calls?': type(type({ 'id?': 'string' })).array(),
})

export type CallResponsePayloadSchema = typeof CallResponsePayloadSchema.infer

export const CallTerminateResponsePayloadSchema = type({ 'success?': 'boolean' })

export type CallTerminateResponsePayloadSchema = typeof CallTerminateResponsePayloadSchema.infer

export const ErrorObjectSchema = type({
  message: type('string').describe('Human-readable description of the error'),
  type: type('string').describe('Error type classification'),
  code: type('number.integer').describe('Numeric error code'),
})

export type ErrorObjectSchema = typeof ErrorObjectSchema.infer

export const ErrorResponseSchema = type({ error: ErrorObjectSchema })

export type ErrorResponseSchema = typeof ErrorResponseSchema.infer

export const ErrorObject1Schema = ErrorObjectSchema

export type ErrorObject1Schema = typeof ErrorObject1Schema.infer

export const ErrorResponse1Schema = ErrorResponseSchema

export type ErrorResponse1Schema = typeof ErrorResponse1Schema.infer

export const PagingInfoSchema = type({
  'cursors?': type({
    'before?': type('string').describe('Before cursor'),
    'after?': type('string').describe('After cursor'),
  }),
  'previous?': type('string').describe('Previous page URL'),
  'next?': type('string').describe('Next page URL'),
})

export type PagingInfoSchema = typeof PagingInfoSchema.infer

export const LanguageObjectSchema = type({
  policy: type("'deterministic'").describe('The language policy the message should follow.'),
  code: type('string').describe(
    'The code of the language or locale to use (e.g., `"en"`, `"en_US"`).',
  ),
})

export type LanguageObjectSchema = typeof LanguageObjectSchema.infer

export const TemplateComponentSchema = type({
  type: type("'header' | 'body' | 'button'").describe('Describes the component type.'),
  'sub_type?': type("'quick_reply' | 'url' | 'catalog'").describe(
    'Required when `type=button`. Not used for other types. Type of button to create.',
  ),
  'parameters?': type('unknown[]').describe(
    'Array of parameter objects with the content of the message.',
  ),
  'index?': type('string')
    .and(/^[2-6, 11-14]$/)
    .describe(
      'Required when `type=button`. Not used for other types. Position index of the button (0-9).',
    ),
})

export type TemplateComponentSchema = typeof TemplateComponentSchema.infer

export const TemplateObjectSchema = type({
  name: type('string').describe('Name of the template.'),
  language: LanguageObjectSchema.describe(
    'Contains a `language` object. Specifies the language the template may be rendered in',
  ),
  'components?': type(TemplateComponentSchema)
    .array()
    .describe('Array of `components` objects containing the parameters of the message.'),
})

export type TemplateObjectSchema = typeof TemplateObjectSchema.infer

export const ParameterObjectSchema = type({
  type: type("'currency' | 'date_time' | 'document' | 'image' | 'text' | 'video'").describe(
    'Describes the parameter type. For text-based templates, only `"currency"`, `"date_time"`, and `"text"` are supported.',
  ),
})

export type ParameterObjectSchema = typeof ParameterObjectSchema.infer

export const HeaderComponentSchema = type(TemplateComponentSchema).and(
  type({
    'type?': "'header'",
    'parameters?': type(type(ParameterObjectSchema).array())
      .and(type('unknown[] >= 1'))
      .describe(
        'Parameters for the header component, which can be `image`, `video`, `document`, or `text`. [15, 16]',
      ),
  }),
)

export type HeaderComponentSchema = typeof HeaderComponentSchema.infer

export const BodyComponentSchema = type(TemplateComponentSchema).and(
  type({
    'type?': "'body'",
    'parameters?': type(ParameterObjectSchema)
      .array()
      .describe(
        'Parameters for the body component, which can be `text`, `currency`, or `date_time`. [17]',
      ),
  }),
)

export type BodyComponentSchema = typeof BodyComponentSchema.infer

export const ButtonParameterObjectSchema = type({
  type: type("'payload' | 'text'").describe('Indicates the type of parameter for the button.'),
})

export type ButtonParameterObjectSchema = typeof ButtonParameterObjectSchema.infer

export const ButtonComponentSchema = type(TemplateComponentSchema).and(
  type({
    'type?': "'button'",
    sub_type: "'quick_reply' | 'url' | 'catalog'",
    index: type('string').and(/^[2-6, 11-14]$/),
    parameters: type(type(ButtonParameterObjectSchema).array())
      .and(type('unknown[] >= 1'))
      .describe(
        'Parameters for the button component, which are `payload` for quick reply or `text` for URL buttons.',
      ),
  }),
)

export type ButtonComponentSchema = typeof ButtonComponentSchema.infer

export const TextParameterSchema = type(ParameterObjectSchema).and(
  type({
    'type?': "'text'",
    text: type('string')
      .narrow((data, ctx) => [...data].length <= 32768 || ctx.mustBe('at most 32768 characters'))
      .describe("The message's text."),
  }),
)

export type TextParameterSchema = typeof TextParameterSchema.infer

export const CurrencyObjectSchema = type({
  fallback_value: type('string').describe('Default text if localization fails.'),
  code: type('string').describe('Currency code as defined in ISO 4217.'),
  amount_1000: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Amount multiplied by 1000 (e.g., 100000 for $100.00).',
  ),
})

export type CurrencyObjectSchema = typeof CurrencyObjectSchema.infer

export const CurrencyParameterSchema = type(ParameterObjectSchema).and(
  type({ 'type?': "'currency'", currency: CurrencyObjectSchema }),
)

export type CurrencyParameterSchema = typeof CurrencyParameterSchema.infer

export const DateTimeObjectSchema = type({
  fallback_value: type('string').describe(
    'Default text. For Cloud API, this fallback value is always used.',
  ),
})

export type DateTimeObjectSchema = typeof DateTimeObjectSchema.infer

export const DateTimeParameterSchema = type(ParameterObjectSchema).and(
  type({ 'type?': "'date_time'", date_time: DateTimeObjectSchema }),
)

export type DateTimeParameterSchema = typeof DateTimeParameterSchema.infer

export const MediaObjectSchema = type(
  type({
    id: type('string').describe('The media object ID. **Required when `link` is not used.**'),
  }),
)
  .or(
    type({
      link: type('string.url').describe(
        'The protocol and URL of the media to be sent (HTTP/HTTPS only).',
      ),
    }),
  )
  .describe('A media object. Either `id` or `link` is required.')

export type MediaObjectSchema = typeof MediaObjectSchema.infer

export const DocumentParameterSchema = type(ParameterObjectSchema).and(
  type({
    'type?': "'document'",
    document: MediaObjectSchema.describe(
      'Only PDF documents are supported for media-based message templates. Captions not supported.',
    ),
  }),
)

export type DocumentParameterSchema = typeof DocumentParameterSchema.infer

export const ImageParameterSchema = type(ParameterObjectSchema).and(
  type({
    'type?': "'image'",
    image: MediaObjectSchema.describe('A media object of type image. Captions not supported. [15]'),
  }),
)

export type ImageParameterSchema = typeof ImageParameterSchema.infer

export const VideoParameterSchema = type(ParameterObjectSchema).and(
  type({
    'type?': "'video'",
    video: MediaObjectSchema.describe('A media object of type video. Captions not supported. [16]'),
  }),
)

export type VideoParameterSchema = typeof VideoParameterSchema.infer

export const ButtonPayloadParameterSchema = type(ButtonParameterObjectSchema).and(
  type({
    'type?': "'payload'",
    payload: type('string').describe(
      'Developer-defined payload that is returned when the quick reply button is clicked.',
    ),
  }),
)

export type ButtonPayloadParameterSchema = typeof ButtonPayloadParameterSchema.infer

export const ButtonTextParameterSchema = type(ButtonParameterObjectSchema).and(
  type({
    'type?': "'text'",
    text: type('string').describe(
      'Developer-provided suffix that is appended to the predefined prefix URL in the template.',
    ),
  }),
)

export type ButtonTextParameterSchema = typeof ButtonTextParameterSchema.infer

export const MarketingMessageRequestPayloadSchema = type({
  messaging_product: type("'whatsapp'").describe('Messaging service used. Must be "whatsapp"'),
  recipient_type: type("'individual'").describe('Type of recipient. Must be "individual"'),
  to: type('string').describe('WhatsApp ID or phone number of the message recipient'),
  type: type("'template'").describe('Type of message. Must be "template" for marketing messages'),
  template: TemplateObjectSchema,
  'product_policy?': type("'CLOUD_API_FALLBACK' | 'STRICT'").describe(
    'Optional product policy setting',
  ),
  'message_activity_sharing?': type('boolean').describe(
    'Optional flag to control message activity sharing',
  ),
  '+': 'reject',
})

export type MarketingMessageRequestPayloadSchema = typeof MarketingMessageRequestPayloadSchema.infer

export const MessageStatusSchema = type(
  "'accepted' | 'held_for_quality_assessment' | 'paused'",
).describe(
  'The status of a WhatsApp message:\n- `accepted`: The message has been accepted by WhatsApp and is being processed\n- `held_for_quality_assessment`: The message is being held for quality assessment before delivery\n- `paused`: The message delivery has been paused\n',
)

export type MessageStatusSchema = typeof MessageStatusSchema.infer

export const MarketingMessageResponsePayloadSchema = type({
  'contacts?': type(type({ 'input?': 'string', 'wa_id?': 'string' })).array(),
  'messages?': type(type({ 'id?': 'string', 'message_status?': MessageStatusSchema })).array(),
  'messaging_product?': 'string',
})

export type MarketingMessageResponsePayloadSchema =
  typeof MarketingMessageResponsePayloadSchema.infer

export const MessageContextSchema = type({
  'message_id?': type('string').describe('The ID of the message to which this message is a reply.'),
}).describe('Context information for replying to a message')

export type MessageContextSchema = typeof MessageContextSchema.infer

export const BaseMessagePropertiesSchema = type({
  messaging_product: 'string',
  recipient_type: type("'individual' | 'group'").describe('The type of recipient.'),
  to: type('string').describe(
    "The recipient's phone number for individual messages, and group-id for group message.",
  ),
  type: type('string').describe('The type of message'),
  'context?': MessageContextSchema,
}).describe('Common properties shared by all message types')

export type BaseMessagePropertiesSchema = typeof BaseMessagePropertiesSchema.infer

export const MediaObject1Schema = type(
  type({
    id: type('string').describe('The media object ID. **Required when `link` is not used.**'),
    'caption?': type('string')
      .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
      .describe('Optional caption for the media'),
    '+': 'reject',
  }),
)
  .or(
    type({
      link: type('string.url').describe(
        'The protocol and URL of the media to be sent (HTTP/HTTPS only).',
      ),
      'caption?': type('string')
        .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
        .describe('Optional caption for the media'),
      '+': 'reject',
    }),
  )
  .describe('A media object. Either `id` or `link` is required.')

export type MediaObject1Schema = typeof MediaObject1Schema.infer

export const TextMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({
    'type?': "'text'",
    text: type({
      'body?': type('string').describe('The text of the message.'),
      'preview_url?': 'boolean',
      '+': 'reject',
    }),
    '+': 'reject',
  }),
)

export type TextMessageSchema = typeof TextMessageSchema.infer

export const AudioMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({ 'type?': "'audio'", audio: MediaObjectSchema, '+': 'reject' }),
)

export type AudioMessageSchema = typeof AudioMessageSchema.infer

export const DocumentMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({ 'type?': "'document'", document: MediaObjectSchema, '+': 'reject' }),
)

export type DocumentMessageSchema = typeof DocumentMessageSchema.infer

export const ImageMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({ 'type?': "'image'", image: MediaObjectSchema, '+': 'reject' }),
)

export type ImageMessageSchema = typeof ImageMessageSchema.infer

export const LocationMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({
    'type?': "'location'",
    location: type({
      'address?': type('string').describe('The address of the location.'),
      'latitude?': type('string').describe('The latitude of the location.'),
      'longitude?': type('string').describe('The longitude of the location.'),
      'name?': type('string').describe('The name of the location.'),
      '+': 'reject',
    }),
    '+': 'reject',
  }),
)

export type LocationMessageSchema = typeof LocationMessageSchema.infer

export const VideoMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({ 'type?': "'video'", video: MediaObjectSchema, '+': 'reject' }),
)

export type VideoMessageSchema = typeof VideoMessageSchema.infer

export const StickerMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({
    'type?': "'sticker'",
    sticker: type(
      type({ id: type('string').describe('The ID of the sticker.'), '+': 'reject' }),
    ).or(type({ link: type('string').describe('The URL of the sticker.'), '+': 'reject' })),
    '+': 'reject',
  }),
)

export type StickerMessageSchema = typeof StickerMessageSchema.infer

export const ReactionMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({
    'type?': "'reaction'",
    reaction: type({
      'emoji?': type('string').describe('emoji'),
      'message_id?': type('string').describe('reacted message-id'),
      '+': 'reject',
    }),
    '+': 'reject',
  }),
)

export type ReactionMessageSchema = typeof ReactionMessageSchema.infer

export const HeaderObjectSchema = type({
  type: type("'text' | 'video' | 'image' | 'document'").describe('The header type.'),
  'text?': type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe("Text for the header. Required if 'type' is 'text'. Emojis supported, no markdown."),
  'sub_text?': type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('Optional sub-text for the header. Emojis supported, no markdown.'),
  'document?': MediaObjectSchema.describe(
    "Contains the media object for this document. Required if 'type' is 'document'.",
  ),
  'image?': MediaObjectSchema.describe(
    "Contains the media object for this image. Required if 'type' is 'image'.",
  ),
  'video?': MediaObjectSchema.describe(
    "Contains the media object for this video. Required if 'type' is 'video'.",
  ),
}).describe(
  "Header content displayed on top of a message. Required for 'product_list' type. Cannot be set for 'product' type.",
)

export type HeaderObjectSchema = typeof HeaderObjectSchema.infer

export const BodyObjectSchema = type({
  text: type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe('The content of the message body. Emojis and markdown are supported.'),
}).describe(
  "An object with the body of the message. Optional for 'product' type, required for other interactive message types.",
)

export type BodyObjectSchema = typeof BodyObjectSchema.infer

export const FooterObjectSchema = type({
  text: type('string')
    .narrow((data, ctx) => [...data].length <= 60 || ctx.mustBe('at most 60 characters'))
    .describe('The footer content. Emojis, markdown, and links are supported.'),
}).describe('An object with the footer of the message. Optional.')

export type FooterObjectSchema = typeof FooterObjectSchema.infer

export const SectionObjectSchema = type({
  'title?': type('string')
    .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
    .describe(
      'Title of the section. Required if the message has more than one section. Max 24 characters.',
    ),
  'product_items?': type(
    type(
      type({
        product_retailer_id: type('string').describe(
          'Unique identifier of the product in a catalog.',
        ),
      }),
    ).array(),
  )
    .and(type('1 <= unknown[] <= 30'))
    .describe('Array of product objects.'),
  'rows?': type(
    type(
      type({
        id: type('string')
          .narrow((data, ctx) => [...data].length <= 200 || ctx.mustBe('at most 200 characters'))
          .describe('Unique row identifier.'),
        title: type('string')
          .narrow((data, ctx) => [...data].length <= 24 || ctx.mustBe('at most 24 characters'))
          .describe('Row title.'),
        'description?': type('string')
          .narrow((data, ctx) => [...data].length <= 72 || ctx.mustBe('at most 72 characters'))
          .describe('Optional row description.'),
      }),
    ).array(),
  )
    .and(type('unknown[] <= 10'))
    .describe('Contains a list of rows.'),
}).describe('A section object, used in List Messages and Multi-Product Messages.')

export type SectionObjectSchema = typeof SectionObjectSchema.infer

export const ActionObjectSchema = type(
  type(
    type(
      type(
        type(
          type({
            button: type('string')
              .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
              .describe(
                'Button content for List Messages. Cannot be empty, must be unique. Emojis supported, no markdown.',
              ),
            sections: type(type(SectionObjectSchema).array())
              .and(type('1 <= unknown[] <= 10'))
              .describe('Array of section objects.'),
          }),
        ).or(
          type({
            buttons: type(
              type(
                type({
                  type: type("'reply'").describe(
                    'Only supported type is "reply" for Reply Button.',
                  ),
                  reply: type({
                    id: type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
                      )
                      .describe('Unique identifier for your button. No leading/trailing spaces.'),
                    title: type('string')
                      .narrow(
                        (data, ctx) =>
                          [...data].length <= 20 || ctx.mustBe('at most 20 characters'),
                      )
                      .describe(
                        'Button title. Cannot be empty, must be unique. Emojis supported, no markdown.',
                      ),
                  }),
                }),
              ).array(),
            )
              .and(type('1 <= unknown[] <= 3'))
              .describe('Array of button objects.'),
          }),
        ),
      ).or(
        type({
          catalog_id: type('string').describe(
            'Unique identifier of the Facebook catalog linked to your WhatsApp Business Account.',
          ),
          'product_retailer_id?': type('string').describe(
            'Unique identifier of the product in a catalog. Required for Single Product Messages.',
          ),
          'sections?': type(type(SectionObjectSchema).array())
            .and(type('1 <= unknown[] <= 10'))
            .describe('Array of section objects.'),
        }),
      ),
    ).or(
      type({
        name: "'catalog_message'",
        parameters: type({
          thumbnail_product_retailer_id: type('string').describe(
            'Product retailer ID for the thumbnail.',
          ),
        }),
      }),
    ),
  ).or(type({ name: "'flow'", parameters: 'unknown | unknown' })),
)
  .or(type({ name: "'call_permission_request'" }))
  .describe(
    'Action you want the user to perform after reading the message. Its structure varies by interactive message type.',
  )

export type ActionObjectSchema = typeof ActionObjectSchema.infer

export const InteractiveObjectSchema = type({
  type: type(
    "'button' | 'call_permission_request' | 'catalog_message' | 'list' | 'product' | 'product_list' | 'flow'",
  ).describe('The type of interactive message to send.'),
  'header?': HeaderObjectSchema,
  'body?': BodyObjectSchema,
  'footer?': FooterObjectSchema,
  action: ActionObjectSchema,
}).describe('An object containing the content for an interactive message.')

export type InteractiveObjectSchema = typeof InteractiveObjectSchema.infer

export const InteractiveMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({ 'type?': "'interactive'", interactive: InteractiveObjectSchema, '+': 'reject' }),
)

export type InteractiveMessageSchema = typeof InteractiveMessageSchema.infer

export const TemplateMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({ 'type?': "'template'", template: TemplateObjectSchema }),
)

export type TemplateMessageSchema = typeof TemplateMessageSchema.infer

export const AddressObjectSchema = type({
  'city?': type('string').describe('City name'),
  'country?': type('string').describe('Full country name'),
  'country_code?': type('string').describe('Two-letter ISO country code'),
  'state?': type('string').describe('State abbreviation'),
  'street?': type('string').describe('Street address'),
  'type?': type("'HOME' | 'WORK'").describe('Address type'),
  'zip?': type('string').describe('ZIP code'),
  '+': 'reject',
})

export type AddressObjectSchema = typeof AddressObjectSchema.infer

export const EmailObjectSchema = type({
  email: type('string.email').describe('Email address'),
  'type?': type("'HOME' | 'WORK'").describe('Email type'),
  '+': 'reject',
})

export type EmailObjectSchema = typeof EmailObjectSchema.infer

export const NameObjectSchema = type({
  'first_name?': type('string').describe('First name'),
  'formatted_name?': type('string').describe('Formatted full name'),
  'last_name?': type('string').describe('Last name'),
  'middle_name?': type('string').describe('Middle name'),
  'prefix?': type('string').describe('Name prefix'),
  'suffix?': type('string').describe('Name suffix'),
  '+': 'reject',
})

export type NameObjectSchema = typeof NameObjectSchema.infer

export const OrganizationObjectSchema = type({
  'company?': type('string').describe('Company name'),
  'department?': type('string').describe('Department name'),
  'title?': type('string').describe('Job title'),
  '+': 'reject',
})

export type OrganizationObjectSchema = typeof OrganizationObjectSchema.infer

export const PhoneObjectSchema = type({
  phone: type('string').describe('Phone number'),
  'type?': type("'HOME' | 'WORK'").describe('Phone type'),
  'wa_id?': type('string').describe('WhatsApp ID'),
  '+': 'reject',
})

export type PhoneObjectSchema = typeof PhoneObjectSchema.infer

export const UrlObjectSchema = type({
  'type?': type("'HOME' | 'WORK'").describe('URL type'),
  url: type('string.url').describe('URL'),
  '+': 'reject',
})

export type UrlObjectSchema = typeof UrlObjectSchema.infer

export const ContactObjectSchema = type({
  'addresses?': type(AddressObjectSchema).array().describe('Full contact address(es)'),
  'birthday?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Date of birth (YYYY-MM-DD format)'),
  'emails?': type(EmailObjectSchema).array().describe('Contact email address(es)'),
  'name?': NameObjectSchema.describe('Contact name object'),
  'org?': OrganizationObjectSchema.describe('Contact organization information'),
  'phones?': type(PhoneObjectSchema).array().describe('Contact phone number(s)'),
  'urls?': type(UrlObjectSchema).array().describe('Contact URL(s)'),
  '+': 'reject',
})

export type ContactObjectSchema = typeof ContactObjectSchema.infer

export const ContactsMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({
    'type?': "'contacts'",
    contacts: type(type(ContactObjectSchema).array()).and(type('1 <= unknown[] <= 5')),
    '+': 'reject',
  }),
)

export type ContactsMessageSchema = typeof ContactsMessageSchema.infer

export const MessageSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(type(TextMessageSchema).and({ type: "'text'" })).or(
                    type(AudioMessageSchema).and({ type: "'audio'" }),
                  ),
                ).or(type(DocumentMessageSchema).and({ type: "'document'" })),
              ).or(type(ImageMessageSchema).and({ type: "'image'" })),
            ).or(type(LocationMessageSchema).and({ type: "'location'" })),
          ).or(type(VideoMessageSchema).and({ type: "'video'" })),
        ).or(type(StickerMessageSchema).and({ type: "'sticker'" })),
      ).or(type(ReactionMessageSchema).and({ type: "'reaction'" })),
    ).or(type(InteractiveMessageSchema).and({ type: "'interactive'" })),
  ).or(type(TemplateMessageSchema).and({ type: "'template'" })),
).or(type(ContactsMessageSchema).and({ type: "'contacts'" }))

export type MessageSchema = typeof MessageSchema.infer

export const MessageResponsePayloadSchema = type({
  'contacts?': type(type({ 'input?': 'string', 'wa_id?': 'string' })).array(),
  'messages?': type(type({ 'id?': 'string', 'message_status?': MessageStatusSchema })).array(),
  'messaging_product?': 'string',
})

export type MessageResponsePayloadSchema = typeof MessageResponsePayloadSchema.infer

export const MarkMessageRequestPayloadSchema = type({
  message_id: 'string',
  messaging_product: 'string',
  status: 'string',
})

export type MarkMessageRequestPayloadSchema = typeof MarkMessageRequestPayloadSchema.infer

export const MarkMessageResponsePayloadSchema = type({ 'success?': 'boolean' })

export type MarkMessageResponsePayloadSchema = typeof MarkMessageResponsePayloadSchema.infer

export const QrCodeDetailsSchema = type({
  code: type('string')
    .and(/^[A-Z2-7]{14}$/)
    .describe('Unique 14-character QR code identifier'),
  prefilled_message: type('string').describe(
    'Pre-filled message text that appears in customer chat',
  ),
  deep_link_url: type('string.url').describe(
    'WhatsApp deep link URL for direct conversation initiation',
  ),
  'creation_time?': type('number.integer').describe(
    'Unix timestamp when QR code was created (first-party apps only)',
  ),
  'qr_image_url?': type('string.url').describe(
    'QR code image download URL (when format specified in fields)',
  ),
}).describe('Complete details of a message QR code')

export type QrCodeDetailsSchema = typeof QrCodeDetailsSchema.infer

export const QrCodeListSchema = type({
  data: type(QrCodeDetailsSchema).array().describe('Array of QR code objects'),
  'paging?': type({
    'cursors?': type({
      'before?': type('string').describe('Cursor for accessing the previous page of results'),
      'after?': type('string').describe('Cursor for accessing the next page of results'),
    }),
    'previous?': type('string.url').describe('URL for the previous page of results'),
    'next?': type('string.url').describe('URL for the next page of results'),
  }).describe(
    'Pagination information for navigating through large result sets.\nContains cursors for accessing previous and next pages of results.\n',
  ),
}).describe('List of message QR codes with pagination information')

export type QrCodeListSchema = typeof QrCodeListSchema.infer

export const CreateQrCodeRequestSchema = type({
  prefilled_message: type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe('Pre-filled message text (max 140 characters) that appears in customer chat'),
  'generate_qr_image?': type("'PNG' | 'SVG'").describe(
    'QR image format. When specified, response includes qr_image_url',
  ),
}).describe('Request payload for creating a new message QR code')

export type CreateQrCodeRequestSchema = typeof CreateQrCodeRequestSchema.infer

export const UpdateQrCodeRequestSchema = type({
  code: type('string')
    .and(/^[A-Z2-7]{14}$/)
    .narrow((data, ctx) => [...data].length === 14 || ctx.mustBe('exactly 14 characters'))
    .describe('14-character QR code identifier to update'),
  prefilled_message: type('string')
    .narrow((data, ctx) => [...data].length <= 140 || ctx.mustBe('at most 140 characters'))
    .describe('New pre-filled message text (max 140 characters)'),
}).describe('Request payload for updating an existing message QR code')

export type UpdateQrCodeRequestSchema = typeof UpdateQrCodeRequestSchema.infer

export const QrCodeResponseSchema = type({
  code: type('string')
    .and(/^[A-Z2-7]{14}$/)
    .describe(
      'Unique 14-character identifier for the QR code. This code is used\nfor future updates or deletions.\n',
    ),
  prefilled_message: type('string').describe(
    'The pre-filled message text associated with this QR code.\nThis text appears when customers use the QR code.\n',
  ),
  deep_link_url: type('string.url').describe(
    'WhatsApp deep link URL that can be used directly without QR code scanning.\nCustomers can click this link to start a conversation with the pre-filled message.\n',
  ),
  'qr_image_url?': type('string.url').describe(
    'URL to download the QR code image. Only present if generate_qr_image\nparameter was specified in the request. Image format matches the requested format.\n',
  ),
}).describe('Response containing QR code details after creation or update')

export type QrCodeResponseSchema = typeof QrCodeResponseSchema.infer

export const GraphAPIError2Schema = type({
  error: type({
    message: type('string').describe('Human-readable error message'),
    type: type('string').describe('Error category type'),
    code: type('number.integer').describe('Numeric error code'),
    'error_subcode?': type('number.integer').describe('More specific error subcode when available'),
    'fbtrace_id?': type('string').describe(
      'Unique identifier for debugging and support requests with Meta',
    ),
    'is_transient?': type('boolean').describe(
      'Indicates whether this error is temporary and the request should be retried',
    ),
    'error_user_title?': type('string').describe('User-friendly error title for display purposes'),
    'error_user_msg?': type('string').describe('User-friendly error message for display purposes'),
  }),
}).describe('Standard Graph API error response')

export type GraphAPIError2Schema = typeof GraphAPIError2Schema.infer

export const QrCodeResponse1Schema = type({
  data: type(type(QrCodeDetailsSchema).array())
    .and(type('unknown[] == 1'))
    .describe(
      'Array containing the single QR code object (maintains consistency with collection endpoint)',
    ),
}).describe('Individual QR code response containing a single QR code in data array format')

export type QrCodeResponse1Schema = typeof QrCodeResponse1Schema.infer

export const DeleteQrCodeResponseSchema = type({
  success: type('boolean').describe('Indicates whether the QR code was successfully deleted'),
}).describe('Response confirming successful QR code deletion')

export type DeleteQrCodeResponseSchema = typeof DeleteQrCodeResponseSchema.infer

export const GraphAPIError3Schema = type({
  error: type({
    message: type('string').describe('Human-readable error message'),
    type: type('string').describe('Error category type'),
    code: type('number.integer').describe('Numeric error code'),
    'error_subcode?': type('number.integer').describe('More specific error subcode when available'),
    'fbtrace_id?': type('string').describe(
      'Unique identifier for debugging and support requests with Meta',
    ),
    'is_transient?': type('boolean').describe(
      'Indicates whether this error is temporary and the request should be retried',
    ),
    'error_user_title?': type('string').describe('User-friendly error title for display purposes'),
    'error_user_msg?': type('string').describe('User-friendly error message for display purposes'),
  }),
}).describe('Standard Graph API error response')

export type GraphAPIError3Schema = typeof GraphAPIError3Schema.infer

export const EncryptedMessageRequestSchema = type({
  messaging_product: type("'whatsapp'").describe(
    'Messaging service used for the request. Use whatsapp.',
  ),
  encrypted_contents: type('string').describe(
    'JWE payload with encrypted messages structure. This should be a valid JWE token containing the encrypted message payload.',
  ),
  '+': 'reject',
})

export type EncryptedMessageRequestSchema = typeof EncryptedMessageRequestSchema.infer

export const EncryptedMessageResponseSchema = type({
  encrypted_contents: type('string').describe(
    'JWE payload with encrypted messages response structure. Contains the encrypted response from the WhatsApp Business API.',
  ),
})

export type EncryptedMessageResponseSchema = typeof EncryptedMessageResponseSchema.infer

export const ErrorResponse2Schema = type({
  'error?': type({
    'message?': type('string').describe('Error message describing what went wrong'),
    'type?': type('string').describe('Error type'),
    'code?': type('number.integer').describe('Error code'),
    'error_subcode?': type('number.integer').describe(
      'Error subcode for more specific error identification',
    ),
  }),
})

export type ErrorResponse2Schema = typeof ErrorResponse2Schema.infer

export const WhatsAppBusinessAppealStatusSchema = type(
  "'PENDING' | 'APPROVED' | 'REJECTED' | 'UNDER_REVIEW' | 'EXPIRED' | 'CANCELLED'",
).describe('Official Business Account appeal and verification status')

export type WhatsAppBusinessAppealStatusSchema = typeof WhatsAppBusinessAppealStatusSchema.infer

export const OfficialBusinessAccountStatusSchema = type({
  id: type('string').describe('Unique identifier for the WhatsApp Business Account phone number'),
  oba_status: WhatsAppBusinessAppealStatusSchema,
  status_message: type('string').describe(
    'Human-readable message describing the current Official Business Account status',
  ),
}).describe(
  'Official Business Account status information for a WhatsApp Business Account phone number',
)

export type OfficialBusinessAccountStatusSchema = typeof OfficialBusinessAccountStatusSchema.infer

export const OfficialBusinessAccountUpdateRequestSchema = type({
  business_website_url: type('string.url').describe('Official business website URL'),
  primary_country_of_operation: type('string').describe(
    'Primary country where the business operates',
  ),
  'primary_language?': type('string').describe('Primary language used by the business'),
  'parent_business_or_brand?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Parent business or brand name'),
  'supporting_links?': type('string.url[]')
    .and(type('5 <= unknown[] <= 10'))
    .describe('Supporting links that demonstrate business notability (minimum 5, maximum 10)'),
  'additional_supporting_information?': type('string')
    .narrow((data, ctx) => [...data].length <= 1000 || ctx.mustBe('at most 1000 characters'))
    .describe('Additional information to support the Official Business Account application'),
}).describe('Request payload for updating Official Business Account status')

export type OfficialBusinessAccountUpdateRequestSchema =
  typeof OfficialBusinessAccountUpdateRequestSchema.infer

export const OfficialBusinessAccountUpdateResponseSchema = type({
  success: type('boolean').describe('Indicates if the operation was successful'),
  message: type('string').describe('Human-readable message describing the result of the operation'),
  'updated_status?': OfficialBusinessAccountStatusSchema,
  'tracking_id?': type('string').describe(
    'Unique identifier for tracking the application/update request',
  ),
}).describe('Response for Official Business Account status update operation')

export type OfficialBusinessAccountUpdateResponseSchema =
  typeof OfficialBusinessAccountUpdateResponseSchema.infer

export const PhoneNumberInfoSchema = type({
  'id?': type('string').describe('The ID associated with the phone number'),
  'display_phone_number?': type('string').describe('The string representation of the phone number'),
  'verified_name?': type('string').describe('The verified name associated with the phone number'),
  'quality_rating?': type("'GREEN' | 'YELLOW' | 'RED' | 'NA'").describe(
    'The quality rating of the phone number based on how messages have been received by recipients in recent days.\n- GREEN: High Quality\n- YELLOW: Medium Quality\n- RED: Low Quality\n- NA: Quality has not been determined\n',
  ),
  'code_verification_status?': type("'VERIFIED' | 'UNVERIFIED'").describe(
    'The two-step verification status for the phone number indicating whether the number has completed two-step verification.\n- VERIFIED: Phone number has completed two-step verification\n- UNVERIFIED: Two-step verification is pending or incomplete\n',
  ),
  'name_status?': type(
    "'APPROVED' | 'AVAILABLE_WITHOUT_REVIEW' | 'DECLINED' | 'EXPIRED' | 'PENDING_REVIEW' | 'NONE'",
  ).describe(
    'The status of a display name associated with a specific phone number.\n- APPROVED: The display name has been approved and is ready to use.\n- AVAILABLE_WITHOUT_REVIEW: The display name is ready to use without review.\n- DECLINED: The display name has not been approved.\n- EXPIRED: The display name approval has expired.\n- PENDING_REVIEW: The display name is under review.\n- NONE: No display name verification request exists.\n',
  ),
}).describe('Phone number information and status')

export type PhoneNumberInfoSchema = typeof PhoneNumberInfoSchema.infer

export const MessageRequestSchema = type({
  messaging_product: type("'whatsapp'").describe('Messaging service used for the request'),
  'recipient_type?': type("'individual' | 'group'").describe('Type of recipient'),
  to: type('string').describe("Recipient's phone number (with country code) or group ID"),
  type: type(
    "'text' | 'image' | 'audio' | 'video' | 'document' | 'location' | 'contacts' | 'template' | 'interactive' | 'reaction' | 'sticker'",
  ).describe('Type of message being sent'),
  'text?': TextMessageSchema,
  'context?': MessageContextSchema,
}).describe('Request to send a message via WhatsApp Business API')

export type MessageRequestSchema = typeof MessageRequestSchema.infer

export const TextMessage1Schema = type({
  body: type('string')
    .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))
    .describe('Text content of the message'),
  'preview_url?': type('boolean').describe('Whether to show URL preview'),
})

export type TextMessage1Schema = typeof TextMessage1Schema.infer

export const MessageContext1Schema = type({
  'message_id?': type('string').describe('ID of message being replied to'),
})

export type MessageContext1Schema = typeof MessageContext1Schema.infer

export const CallingSettingsSchema = type({
  status: type("'enabled' | 'disabled'").describe('Enable or disable calling feature'),
  'call_icon_visibility?': type("'visible' | 'hidden'").describe(
    'Control visibility of the call icon',
  ),
})

export type CallingSettingsSchema = typeof CallingSettingsSchema.infer

export const SettingsRequestSchema = type({ 'calling?': CallingSettingsSchema }).describe(
  'Request to update phone number settings',
)

export type SettingsRequestSchema = typeof SettingsRequestSchema.infer

export const RegisterRequestSchema = type({
  messaging_product: type("'whatsapp'").describe('Messaging service used for the request'),
  pin: type('string')
    .and(/^[0-9]{6}$/)
    .describe('6-digit PIN for two-step verification'),
})

export type RegisterRequestSchema = typeof RegisterRequestSchema.infer

export const VerifyCodeRequestSchema = type({
  code: type('string')
    .and(/^[0-9]{6}$/)
    .describe('6-digit verification code received via SMS or voice'),
})

export type VerifyCodeRequestSchema = typeof VerifyCodeRequestSchema.infer

export const TwoStepVerificationRequestSchema = type({
  pin: type('string')
    .and(/^[0-9]{6}$/)
    .describe('6-digit PIN for two-step verification'),
})

export type TwoStepVerificationRequestSchema = typeof TwoStepVerificationRequestSchema.infer

export const WhatsAppBusinessAccountToNumberStatusSchema = type(
  "'CONNECTED' | 'DISCONNECTED' | 'PENDING' | 'FLAGGED' | 'RESTRICTED' | 'RATE_LIMITED' | 'MESSAGING_LIMIT_TIER_0' | 'MESSAGING_LIMIT_TIER_1' | 'MESSAGING_LIMIT_TIER_2' | 'MESSAGING_LIMIT_TIER_3' | 'MESSAGING_LIMIT_TIER_4'",
).describe('Connection status between WhatsApp Business Account and phone number')

export type WhatsAppBusinessAccountToNumberStatusSchema =
  typeof WhatsAppBusinessAccountToNumberStatusSchema.infer

export const WhatsAppBusinessApiDataSchema = type({
  'pin?': type('string').describe('Two-step verification PIN (can be empty string)'),
  'show_security_notifications?': type('boolean').describe(
    'Whether to show security notifications',
  ),
  'notify_user_change_number?': type('boolean').describe(
    'Whether to notify users when changing number',
  ),
}).describe('WhatsApp Business API configuration data')

export type WhatsAppBusinessApiDataSchema = typeof WhatsAppBusinessApiDataSchema.infer

export const WAAPIBusinessGlobalSearchStateStatusSchema = type("'VISIBLE' | 'HIDDEN'").describe(
  'Search visibility status for the WhatsApp Business Account',
)

export type WAAPIBusinessGlobalSearchStateStatusSchema =
  typeof WAAPIBusinessGlobalSearchStateStatusSchema.infer

export const WebhookConfigurationSchema = type({
  override_callback_uri: type('string.url').describe(
    'Override callback URI for webhook notifications (can be empty string)',
  ),
  'verify_token?': type('string').describe('Token used to verify webhook requests'),
}).describe('Webhook configuration settings')

export type WebhookConfigurationSchema = typeof WebhookConfigurationSchema.infer

export const PhoneNumberStatusUpdateRequestSchema = type({
  'connection_status?': WhatsAppBusinessAccountToNumberStatusSchema,
  'webhook_url?': type('string.url').describe('Webhook URL for receiving message notifications'),
  'whatsapp_business_api_data?': WhatsAppBusinessApiDataSchema,
  'pin?': type('string').describe('Two-step verification PIN (can be empty string)'),
  'search_visibility?': WAAPIBusinessGlobalSearchStateStatusSchema,
  'webhook_configuration?': WebhookConfigurationSchema,
  'new_display_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 75 || ctx.mustBe('at most 75 characters'))
    .describe('New display name for name verification request'),
  'username?': type('string').describe('Username for the WhatsApp Business Account'),
}).describe('Request to update phone number status and configuration')

export type PhoneNumberStatusUpdateRequestSchema = typeof PhoneNumberStatusUpdateRequestSchema.infer

export const ContactResponseSchema = type({
  input: type('string').describe('Input phone number'),
  'wa_id?': type('string').describe('WhatsApp ID'),
})

export type ContactResponseSchema = typeof ContactResponseSchema.infer

export const MessageResponseItemSchema = type({ id: type('string').describe('Message ID') })

export type MessageResponseItemSchema = typeof MessageResponseItemSchema.infer

export const MessageResponseSchema = type({
  messaging_product: type("'whatsapp'").describe('Messaging service'),
  contacts: type(ContactResponseSchema).array().describe('Contact information'),
  messages: type(MessageResponseItemSchema).array().describe('Message information'),
}).describe('Response from sending a message')

export type MessageResponseSchema = typeof MessageResponseSchema.infer

export const SuccessResponseSchema = type({
  success: type('boolean').describe('Operation success status'),
}).describe('Generic success response')

export type SuccessResponseSchema = typeof SuccessResponseSchema.infer

export const GraphAPIError4Schema = type({
  error: type({
    message: type('string').describe('Human-readable error message'),
    type: type('string').describe('Error category type'),
    code: type('number.integer').describe('Numeric error code'),
    'error_subcode?': type('number.integer').describe('More specific error subcode when available'),
    'fbtrace_id?': type('string').describe(
      'Unique identifier for debugging and support requests with Meta',
    ),
    'is_transient?': type('boolean').describe(
      'Indicates whether this error is temporary and the request should be retried',
    ),
  }),
}).describe('Standard Graph API error response')

export type GraphAPIError4Schema = typeof GraphAPIError4Schema.infer

export const DeregisterResponseSchema = type({
  success: type('boolean').describe('Indicates whether the deregistration was successful'),
}).describe('Response indicating successful phone number deregistration')

export type DeregisterResponseSchema = typeof DeregisterResponseSchema.infer

export const GraphAPIError5Schema = type({
  error: type({
    message: type('string').describe('Human-readable error message'),
    type: type('string').describe('Error category type'),
    code: type('number.integer').describe('Numeric error code'),
    'error_subcode?': type('number.integer').describe('More specific error subcode when available'),
    'fbtrace_id?': type('string').describe(
      'Unique identifier for debugging and support requests with Meta',
    ),
    'is_transient?': type('boolean').describe(
      'Indicates whether this error is temporary and the request should be retried',
    ),
    'error_user_title?': type('string').describe('User-friendly error title for display purposes'),
    'error_user_msg?': type('string').describe('User-friendly error message for display purposes'),
  }),
}).describe('Standard Graph API error response')

export type GraphAPIError5Schema = typeof GraphAPIError5Schema.infer

export const WhatsAppMessageDeliveryStatusSchema = type(
  "'SENT' | 'DELIVERED' | 'READ' | 'FAILED' | 'DELETED'",
).describe('Message delivery status')

export type WhatsAppMessageDeliveryStatusSchema = typeof WhatsAppMessageDeliveryStatusSchema.infer

export const WebhookUpdateStateSchema = type(
  "'PENDING' | 'DELIVERED' | 'FAILED' | 'RETRYING'",
).describe('State of webhook update delivery')

export type WebhookUpdateStateSchema = typeof WebhookUpdateStateSchema.infer

export const MessageDeliveryStatusEventSchema = type({
  id: type('string').describe('Unique identifier for the delivery status event'),
  delivery_status: WhatsAppMessageDeliveryStatusSchema,
  'webhook_update_state?': WebhookUpdateStateSchema,
  timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp when the delivery status event occurred'),
  'application?': type({
    'id?': type('string').describe('Application ID that processed the event'),
  }).describe('Application information for the event'),
  'webhook_uri?': type('string.url').describe('Webhook URI where the event was delivered'),
  'error_description?': type('string').describe('Error description if the delivery failed'),
}).describe('Message delivery status event occurrence')

export type MessageDeliveryStatusEventSchema = typeof MessageDeliveryStatusEventSchema.infer

export const PaginationInfoSchema = type({
  'cursors?': type({
    'before?': type('string').describe('Cursor for the previous page of results'),
    'after?': type('string').describe('Cursor for the next page of results'),
  }).describe('Pagination cursors for navigation'),
  'previous?': type('string.url').describe('URL for the previous page of results'),
  'next?': type('string.url').describe('URL for the next page of results'),
}).describe('Pagination information for navigating through results')

export type PaginationInfoSchema = typeof PaginationInfoSchema.infer

export const WhatsAppMessageHistorySchema = type({
  id: type('string').describe('Unique identifier for the message history entry'),
  message_id: type('string').describe('WhatsApp message ID (WAMID) for the message'),
  'events?': type({
    'data?': type(MessageDeliveryStatusEventSchema)
      .array()
      .describe('Array of delivery status events'),
    'paging?': PaginationInfoSchema,
  }).describe('Message delivery status events and occurrences'),
}).describe('WhatsApp message history entry with delivery status information')

export type WhatsAppMessageHistorySchema = typeof WhatsAppMessageHistorySchema.infer

export const MessageHistoryResponseSchema = type({
  'data?': type(WhatsAppMessageHistorySchema).array().describe('Array of message history entries'),
  'paging?': PaginationInfoSchema,
}).describe('Paginated response containing message history entries')

export type MessageHistoryResponseSchema = typeof MessageHistoryResponseSchema.infer

export const WhatsAppBusinessAccountBackupSchema = type({
  'password?': type('string').describe('Backup password for account migration'),
  'data?': type('string').describe('Encrypted backup data for account migration'),
}).describe('Backup data for migrating existing WhatsApp Business accounts')

export type WhatsAppBusinessAccountBackupSchema = typeof WhatsAppBusinessAccountBackupSchema.infer

export const WhatsAppDataLocalizationRegionSchema = type(
  "'AE' | 'AU' | 'BH' | 'BR' | 'CA' | 'CH' | 'DE' | 'GB' | 'ID' | 'IN' | 'JP' | 'KR' | 'SG' | 'ZA'",
).describe('Data localization region for message storage (deprecated in v21+)')

export type WhatsAppDataLocalizationRegionSchema = typeof WhatsAppDataLocalizationRegionSchema.infer

export const WhatsAppBusinessPhoneNumberRegistrationRequestSchema = type({
  messaging_product: type("'whatsapp'").describe(
    "Must be 'whatsapp' to indicate WhatsApp Business messaging product",
  ),
  pin: type('string')
    .and(/^[0-9]{6}$/)
    .narrow((data, ctx) => [...data].length === 6 || ctx.mustBe('exactly 6 characters'))
    .describe('6-digit PIN for two-step verification setup'),
  'backup?': WhatsAppBusinessAccountBackupSchema,
  'data_localization_region?': WhatsAppDataLocalizationRegionSchema,
  'meta_store_retention_minutes?': type('number.integer >= 60 & number.integer <= 60').describe(
    'Message retention period in minutes (deprecated in v21+)',
  ),
}).describe('Request payload for registering a WhatsApp Business phone number')

export type WhatsAppBusinessPhoneNumberRegistrationRequestSchema =
  typeof WhatsAppBusinessPhoneNumberRegistrationRequestSchema.infer

export const WhatsAppBusinessPhoneNumberRegistrationResponseSchema = type({
  success: type('boolean').describe('Indicates whether the registration was successful'),
}).describe('Response from phone number registration request')

export type WhatsAppBusinessPhoneNumberRegistrationResponseSchema =
  typeof WhatsAppBusinessPhoneNumberRegistrationResponseSchema.infer

export const GraphAPIError6Schema = type({
  error: type({
    message: type('string').describe('Human-readable error message'),
    type: type('string').describe('Error category type'),
    code: type('number.integer').describe('Numeric error code'),
    'error_subcode?': type('number.integer').describe('More specific error subcode when available'),
    'fbtrace_id?': type('string').describe(
      'Unique identifier for debugging and support requests with Meta',
    ),
    'is_transient?': type('boolean').describe(
      'Indicates whether this error is temporary and the request should be retried',
    ),
    'error_user_title?': type('string').describe('User-friendly error title for display purposes'),
    'error_user_msg?': type('string').describe('User-friendly error message for display purposes'),
  }),
}).describe('Standard Graph API error response')

export type GraphAPIError6Schema = typeof GraphAPIError6Schema.infer

export const RequestCodeRequestSchema = type({
  code_method: type("'SMS' | 'VOICE'").describe('Method for receiving the verification code'),
  language: type('string')
    .and(/^[a-z]{2}_[A-Z]{2}$/)
    .narrow((data, ctx) => [...data].length === 5 || ctx.mustBe('exactly 5 characters'))
    .describe('Language locale for the verification message'),
}).describe('Request body for requesting a verification code')

export type RequestCodeRequestSchema = typeof RequestCodeRequestSchema.infer

export const RequestCodeResponseSchema = type({
  success: type('boolean').describe(
    'Indicates whether the verification code request was successful',
  ),
}).describe('Response after successfully requesting a verification code')

export type RequestCodeResponseSchema = typeof RequestCodeResponseSchema.infer

export const CallingSettingsRequestSchema = type({ calling: CallingSettingsSchema })

export type CallingSettingsRequestSchema = typeof CallingSettingsRequestSchema.infer

export const VideoSettingsSchema = type({
  status: type("'enabled' | 'disabled'").describe('Enable or disable video calling'),
})

export type VideoSettingsSchema = typeof VideoSettingsSchema.infer

export const SipSettingsSchema = type({
  status: type("'enabled' | 'disabled'").describe('Enable or disable SIP calling'),
})

export type SipSettingsSchema = typeof SipSettingsSchema.infer

export const CallingSettings1Schema = type({
  status: type("'enabled' | 'disabled'").describe('Enable or disable calling feature'),
  'call_icon_visibility?': type("'visible' | 'hidden'").describe(
    'Control visibility of the call icon',
  ),
  'video?': VideoSettingsSchema,
  'sip?': SipSettingsSchema,
  'srtp_key_exchange_protocol?': type("'DTLS-SRTP' | 'SDES-SRTP'").describe(
    'SRTP key exchange protocol',
  ),
})

export type CallingSettings1Schema = typeof CallingSettings1Schema.infer

export const UserIdentityChangeSettingsSchema = type({
  enabled: type('boolean').describe('Enable or disable user identity change notifications'),
})

export type UserIdentityChangeSettingsSchema = typeof UserIdentityChangeSettingsSchema.infer

export const UserIdentityChangeSettingsRequestSchema = type({
  user_identity_change: UserIdentityChangeSettingsSchema,
})

export type UserIdentityChangeSettingsRequestSchema =
  typeof UserIdentityChangeSettingsRequestSchema.infer

export const PayloadEncryptionSettingsSchema = type({
  status: type("'enabled' | 'disabled'").describe('Enable or disable payload encryption'),
  'client_encryption_key?': type('string').describe(
    'Base64-encoded public key for payload encryption\n(required when enabling encryption)\n',
  ),
})

export type PayloadEncryptionSettingsSchema = typeof PayloadEncryptionSettingsSchema.infer

export const PayloadEncryptionSettingsRequestSchema = type({
  payload_encryption: PayloadEncryptionSettingsSchema,
})

export type PayloadEncryptionSettingsRequestSchema =
  typeof PayloadEncryptionSettingsRequestSchema.infer

export const StorageConfigurationSettingsSchema = type({
  enabled: type('boolean').describe('Enable or disable custom storage configuration'),
  'region?': type('string').describe('Data storage region'),
})

export type StorageConfigurationSettingsSchema = typeof StorageConfigurationSettingsSchema.infer

export const StorageConfigurationSettingsRequestSchema = type({
  storage_configuration: StorageConfigurationSettingsSchema,
})

export type StorageConfigurationSettingsRequestSchema =
  typeof StorageConfigurationSettingsRequestSchema.infer

export const CallHoursSettingsSchema = type({
  status: type("'enabled' | 'disabled'").describe('Call hours feature status'),
  'timezone?': type('string').describe('Timezone for call hours'),
  'day_of_week_start?': type('string').describe('Start day of the week'),
})

export type CallHoursSettingsSchema = typeof CallHoursSettingsSchema.infer

export const CallIconsSettingsSchema = type({
  'restrict_to_user_countries?': type('string[]').describe(
    'List of countries where call icons are restricted',
  ),
})

export type CallIconsSettingsSchema = typeof CallIconsSettingsSchema.infer

export const SipServerInfoSchema = type({
  app_id: type('string').describe('Application ID for SIP server'),
  hostname: type('string').describe('SIP server hostname'),
  'port?': type('number.integer').describe('SIP server port (optional)'),
  'password?': type('string').describe(
    'SIP password (only included when include_sip_credentials=true)',
  ),
})

export type SipServerInfoSchema = typeof SipServerInfoSchema.infer

export const SipSettingsResponseSchema = type({
  status: type("'enabled' | 'disabled'").describe('SIP calling status'),
  'servers?': type(SipServerInfoSchema).array().describe('SIP server configuration'),
})

export type SipSettingsResponseSchema = typeof SipSettingsResponseSchema.infer

export const VideoSettingsResponseSchema = type({
  status: type("'enabled' | 'disabled'").describe('Video calling status'),
})

export type VideoSettingsResponseSchema = typeof VideoSettingsResponseSchema.infer

export const AudioSettingsResponseSchema = type({
  'status?': type("'enabled' | 'disabled'").describe('Audio calling status'),
})

export type AudioSettingsResponseSchema = typeof AudioSettingsResponseSchema.infer

export const CallingRestrictionsResponseSchema = type({
  'restrictions?': type(
    type({
      'type?': type('string').describe('Type of restriction'),
      'expiration?': type('bigint | number.integer')
        .or(/^-?\d+$/)
        .pipe((data) => BigInt(data))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .describe('Expiration timestamp for the restriction'),
    }),
  ).array(),
})

export type CallingRestrictionsResponseSchema = typeof CallingRestrictionsResponseSchema.infer

export const CallingSettingsResponseSchema = type({
  status: type("'enabled' | 'disabled'").describe('Current calling feature status'),
  call_icon_visibility: type("'visible' | 'hidden'").describe(
    'Current call icon visibility setting',
  ),
  ip_addresses: type({ default: type('string[]').describe('Default IP addresses for calling') }),
  callback_permission_status: type("'enabled' | 'disabled'").describe('Callback permission status'),
  'srtp_key_exchange_protocol?': type("'DTLS-SRTP' | 'SDES-SRTP'").describe(
    'SRTP key exchange protocol (optional)',
  ),
  'call_hours?': CallHoursSettingsSchema,
  'call_icons?': CallIconsSettingsSchema,
  'sip?': SipSettingsResponseSchema,
  'video?': VideoSettingsResponseSchema,
  'audio?': AudioSettingsResponseSchema,
  'restrictions?': CallingRestrictionsResponseSchema,
})

export type CallingSettingsResponseSchema = typeof CallingSettingsResponseSchema.infer

export const PayloadEncryptionSettingsResponseSchema = type({
  status: type("'enabled' | 'disabled'").describe('Payload encryption status'),
  'client_encryption_key_fingerprint?': type('string').describe(
    'Client encryption key fingerprint (when encryption is enabled)',
  ),
  'cloud_encryption_key?': type('string').describe(
    'Cloud encryption key (when encryption is enabled)',
  ),
})

export type PayloadEncryptionSettingsResponseSchema =
  typeof PayloadEncryptionSettingsResponseSchema.infer

export const StorageConfigurationSettingsResponseSchema = type({
  status: type("'default' | 'in_country_storage_enabled'").describe(
    'Data storage configuration status',
  ),
  'data_localization_region?': type('string').describe(
    'Data localization region (when in-country storage is enabled)',
  ),
})

export type StorageConfigurationSettingsResponseSchema =
  typeof StorageConfigurationSettingsResponseSchema.infer

export const PhoneNumberSettingsResponseSchema = type({
  calling: CallingSettingsResponseSchema,
  'payload_encryption?': PayloadEncryptionSettingsResponseSchema,
  storage_configuration: StorageConfigurationSettingsResponseSchema,
})

export type PhoneNumberSettingsResponseSchema = typeof PhoneNumberSettingsResponseSchema.infer

export const VerifyCodeRequest1Schema = type({
  code: type('string')
    .and(/^[0-9]{6}$/)
    .describe('The verification code received via SMS or voice call'),
}).describe('Request payload for phone number verification code verification')

export type VerifyCodeRequest1Schema = typeof VerifyCodeRequest1Schema.infer

export const VerifyCodeResponseSchema = type({
  success: type('boolean').describe(
    'Indicates whether the verification code was successfully verified',
  ),
  'id?': type('string').describe('The phone number ID that was verified'),
}).describe('Response from phone number verification code verification')

export type VerifyCodeResponseSchema = typeof VerifyCodeResponseSchema.infer

export const GraphAPIError7Schema = type({
  error: type({
    message: type('string').describe('Human-readable error message'),
    type: type('string').describe('Error category type'),
    code: type('number.integer').describe('Numeric error code'),
    'error_subcode?': type('number.integer').describe('More specific error subcode when available'),
    'fbtrace_id?': type('string').describe(
      'Unique identifier for debugging and support requests with Meta',
    ),
    'is_transient?': type('boolean').describe(
      'Indicates whether this error is temporary and the request should be retried',
    ),
    'error_user_title?': type('string').describe('User-friendly error title for display purposes'),
    'error_user_msg?': type('string').describe('User-friendly error message for display purposes'),
  }),
}).describe('Standard Graph API error response')

export type GraphAPIError7Schema = typeof GraphAPIError7Schema.infer

export const BusinessPublicKeyVerificationStatusSchema = type("'VALID' | 'MISMATCH'").describe(
  'Status of business public key signature verification',
)

export type BusinessPublicKeyVerificationStatusSchema =
  typeof BusinessPublicKeyVerificationStatusSchema.infer

export const WhatsAppBusinessEncryptionInfoSchema = type({
  business_public_key: type('string').describe(
    'The business public key used for encrypting message payloads.\nThis key is used to encrypt data channel requests and responses.\n',
  ),
  business_public_key_signature_status: BusinessPublicKeyVerificationStatusSchema,
}).describe('Business encryption public key information and verification status')

export type WhatsAppBusinessEncryptionInfoSchema = typeof WhatsAppBusinessEncryptionInfoSchema.infer

export const WhatsAppBusinessEncryptionUploadRequestSchema = type({
  business_public_key: type('string').describe(
    'The business public key in PEM format to be uploaded and signed.\nMust be a valid RSA public key that will be used for payload encryption.\n',
  ),
}).describe('Request payload for uploading business public key')

export type WhatsAppBusinessEncryptionUploadRequestSchema =
  typeof WhatsAppBusinessEncryptionUploadRequestSchema.infer

export const WhatsAppBusinessEncryptionUploadResponseSchema = type({
  success: type('boolean').describe(
    'Indicates whether the public key was successfully uploaded and signed',
  ),
}).describe('Response after successful public key upload')

export type WhatsAppBusinessEncryptionUploadResponseSchema =
  typeof WhatsAppBusinessEncryptionUploadResponseSchema.infer

export const GraphAPIError8Schema = type({
  error: type({
    message: type('string').describe('Human-readable error message'),
    type: type('string').describe('Error category type'),
    code: type('number.integer').describe('Numeric error code'),
    'error_subcode?': type('number.integer').describe('More specific error subcode when available'),
    'fbtrace_id?': type('string').describe(
      'Unique identifier for debugging and support requests with Meta',
    ),
    'is_transient?': type('boolean').describe(
      'Indicates whether this error is temporary and the request should be retried',
    ),
    'error_user_title?': type('string').describe('User-friendly error title for display purposes'),
    'error_user_msg?': type('string').describe('User-friendly error message for display purposes'),
  }),
}).describe('Standard Graph API error response')

export type GraphAPIError8Schema = typeof GraphAPIError8Schema.infer

export const WhatsAppBusinessVerticalSchema = type
  .enumerated(
    'OTHER',
    'AUTO',
    'BEAUTY',
    'APPAREL',
    'EDU',
    'ENTERTAIN',
    'EVENT_PLAN',
    'FINANCE',
    'GROCERY',
    'GOVT',
    'HOTEL',
    'HEALTH',
    'NONPROFIT',
    'PROF_SERVICES',
    'RETAIL',
    'TRAVEL',
    'RESTAURANT',
    'ALCOHOL',
    'ONLINE_GAMBLING',
    'PHYSICAL_GAMBLING',
    'OTC_DRUGS',
  )
  .describe('The industry type of the business')

export type WhatsAppBusinessVerticalSchema = typeof WhatsAppBusinessVerticalSchema.infer

export const WhatsAppBusinessProfileSchema = type({
  messaging_product: type("'whatsapp'").describe('The messaging service used for the request'),
  'about?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 139 || ctx.mustBe('at most 139 characters'))
    .describe("The text to display in business profile's About section"),
  'address?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('The address of the business'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Description of the business'),
  'email?': type('string.email')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The contact email address of the business'),
  'profile_picture_url?': type('string.url').describe('URL of the business profile picture'),
  'websites?': type(
    type(
      type('string.url').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
    ).array(),
  )
    .and(type('unknown[] <= 2'))
    .describe('URLs associated with the business'),
  'vertical?': WhatsAppBusinessVerticalSchema,
}).describe('WhatsApp Business Profile information and settings')

export type WhatsAppBusinessProfileSchema = typeof WhatsAppBusinessProfileSchema.infer

export const WhatsAppBusinessProfileUpdateRequestSchema = type({
  messaging_product: type("'whatsapp'").describe('The messaging service used for the request'),
  'about?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 139 || ctx.mustBe('at most 139 characters'))
    .describe("The text to display in business profile's About section"),
  'address?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('The address of the business'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Description of the business'),
  'email?': type('string.email')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('The contact email address of the business'),
  'profile_picture_handle?': type('string').describe(
    'The handle of the profile picture generated from Resumable Upload API',
  ),
  'websites?': type(
    type(
      type('string.url').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
    ).array(),
  )
    .and(type('unknown[] <= 2'))
    .describe('URLs associated with the business'),
  'vertical?': WhatsAppBusinessVerticalSchema,
}).describe('Request payload for updating WhatsApp Business Profile')

export type WhatsAppBusinessProfileUpdateRequestSchema =
  typeof WhatsAppBusinessProfileUpdateRequestSchema.infer

export const WhatsAppBusinessProfileResponseSchema = type({
  'data?': type(type({ 'business_profile?': WhatsAppBusinessProfileSchema })).array(),
}).describe('Response containing business profile information')

export type WhatsAppBusinessProfileResponseSchema =
  typeof WhatsAppBusinessProfileResponseSchema.infer

export const WhatsAppBusinessProfileUpdateResponseSchema = type({
  'success?': type('boolean').describe('Indicates whether the update was successful'),
}).describe('Response after updating business profile')

export type WhatsAppBusinessProfileUpdateResponseSchema =
  typeof WhatsAppBusinessProfileUpdateResponseSchema.infer

export const GrievanceOfficerDetailsSchema = type({
  'name?': type('string').describe('Full name of the grievance officer'),
  'email?': type('string.email').describe('Email address for grievance officer contact'),
  'mobile_number?': type('string')
    .and(/^\\+[1-9]\\d{1,14}$/)
    .describe('Mobile phone number for grievance officer (with country code)'),
  'landline_number?': type('string')
    .and(/^\\+[1-9]\\d{1,14}$/)
    .describe('Landline phone number for grievance officer (with country code)'),
}).describe('Contact information for the designated grievance officer')

export type GrievanceOfficerDetailsSchema = typeof GrievanceOfficerDetailsSchema.infer

export const CustomerCareDetailsSchema = type({
  'email?': type('string.email').describe('Email address for customer care contact'),
  'mobile_number?': type('string')
    .and(/^\\+[1-9]\\d{1,14}$/)
    .describe('Mobile phone number for customer care (with country code)'),
  'landline_number?': type('string')
    .and(/^\\+[1-9]\\d{1,14}$/)
    .describe('Landline phone number for customer care (with country code)'),
}).describe('Contact information for customer care and support')

export type CustomerCareDetailsSchema = typeof CustomerCareDetailsSchema.infer

export const BusinessComplianceInfoSchema = type({
  whatsapp_business_account_id: type('string').describe(
    'Unique identifier for the WhatsApp Business Account',
  ),
  'messaging_product?': type("'whatsapp'").describe(
    "Messaging product identifier, always 'whatsapp' for WhatsApp Business",
  ),
  'entity_name?': type('string').describe('Legal name of the business entity'),
  'entity_type?': type('string').describe(
    'Type of business entity (e.g., Partnership, Private Limited Company, etc.)',
  ),
  'entity_type_custom?': type('string').describe(
    "Custom entity type description when standard types don't apply",
  ),
  'is_registered?': type('boolean').describe(
    'Whether the business entity is officially registered with regulatory authorities',
  ),
  'grievance_officer_details?': GrievanceOfficerDetailsSchema,
  'customer_care_details?': CustomerCareDetailsSchema,
}).describe('WhatsApp Business Account compliance information and regulatory details')

export type BusinessComplianceInfoSchema = typeof BusinessComplianceInfoSchema.infer

export const BusinessEntityTypeSchema = type(
  "'LIMITED_LIABILITY_PARTNERSHIP' | 'SOLE_PROPRIETORSHIP' | 'PARTNERSHIP' | 'PUBLIC_COMPANY' | 'PRIVATE_COMPANY' | 'OTHER'",
).describe('Type of business entity for compliance purposes')

export type BusinessEntityTypeSchema = typeof BusinessEntityTypeSchema.infer

export const GrievanceOfficerUpdateDetailsSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Full name of the grievance officer'),
  email: type('string.email')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Email address for grievance officer contact'),
  'mobile_number?': type('string')
    .and(/^\\+[1-9]\\d{1,14}$/)
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('Mobile phone number for grievance officer (with country code)'),
  'landline_number?': type('string')
    .and(/^\\+[1-9]\\d{1,14}$/)
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('Landline phone number for grievance officer (with country code)'),
}).describe('Contact information for the designated grievance officer')

export type GrievanceOfficerUpdateDetailsSchema = typeof GrievanceOfficerUpdateDetailsSchema.infer

export const CustomerCareUpdateDetailsSchema = type({
  email: type('string.email')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Email address for customer care contact'),
  'mobile_number?': type('string')
    .and(/^\\+[1-9]\\d{1,14}$/)
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('Mobile phone number for customer care (with country code)'),
  'landline_number?': type('string')
    .and(/^\\+[1-9]\\d{1,14}$/)
    .narrow((data, ctx) => [...data].length <= 20 || ctx.mustBe('at most 20 characters'))
    .describe('Landline phone number for customer care (with country code)'),
}).describe('Contact information for customer care and support')

export type CustomerCareUpdateDetailsSchema = typeof CustomerCareUpdateDetailsSchema.infer

export const BusinessComplianceInfoUpdateRequestSchema = type({
  messaging_product: type("'whatsapp'").describe(
    "Messaging product identifier, must be 'whatsapp'",
  ),
  entity_name: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Legal name of the business entity'),
  entity_type: BusinessEntityTypeSchema,
  'entity_type_custom?': type('string')
    .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))
    .describe(
      'Custom entity type description when entity_type is "OTHER". Required for OTHER entity type.',
    ),
  'is_registered?': type('boolean').describe(
    'Whether the business entity is officially registered with regulatory authorities. Can only be used with "OTHER" or "PARTNERSHIP" entity types.',
  ),
  grievance_officer_details: GrievanceOfficerUpdateDetailsSchema,
  customer_care_details: CustomerCareUpdateDetailsSchema,
}).describe('Request object for updating WhatsApp Business Account compliance information')

export type BusinessComplianceInfoUpdateRequestSchema =
  typeof BusinessComplianceInfoUpdateRequestSchema.infer

export const ErrorSchema = type({
  'code?': type('number.integer').describe('Error code'),
  'message?': type('string').describe('Error message'),
  'title?': type('string').describe('Error title'),
  'error_data?': type({ 'details?': type('string').describe('Error details') }),
})

export type ErrorSchema = typeof ErrorSchema.infer

export const GroupInfoSchema = type({
  'id?': type('string').describe('Group ID'),
  'messaging_product?': 'string',
  'join_approval_mode?': type("'approval_required' | 'auto_approve'").describe(
    'Join approval mode for the group',
  ),
  'subject?': type('string').describe('Group subject'),
  'description?': type('string').describe('Group description'),
  'suspended?': type('boolean').describe(
    'Returns true if the group has been suspended by WhatsApp',
  ),
  'creation_timestamp?': type('number.integer').describe(
    'UNIX timestamp in seconds at which the group was created',
  ),
  'participants?': type(type({ 'wa_id?': type('string').describe('WhatsApp user ID') }))
    .array()
    .describe('List of participants in the group'),
  'total_participant_count?': type('number.integer').describe(
    'Total number of participants in the group, excluding your business',
  ),
})

export type GroupInfoSchema = typeof GroupInfoSchema.infer

export const WhatsAppBusinessMessageDeliveryStatusOccurrenceSchema = type({
  id: type('string').describe('Unique identifier for the message delivery status occurrence'),
  delivery_status: WhatsAppMessageDeliveryStatusSchema,
  'error_description?': type('string').describe(
    'Error description if the delivery encountered an error',
  ),
  occurrence_timestamp: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp when the delivery status occurrence happened'),
  'status_timestamp?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp when the status was recorded'),
  'application?': ApplicationNodeSchema,
}).describe('Message delivery status occurrence with detailed event information')

export type WhatsAppBusinessMessageDeliveryStatusOccurrenceSchema =
  typeof WhatsAppBusinessMessageDeliveryStatusOccurrenceSchema.infer

export const WhatsAppMessageHistoryEventsEdgeSchema = type({
  'cursor?': type('string').describe('Pagination cursor for this edge'),
  node: WhatsAppBusinessMessageDeliveryStatusOccurrenceSchema,
}).describe('Edge containing message delivery status occurrence with pagination cursor')

export type WhatsAppMessageHistoryEventsEdgeSchema =
  typeof WhatsAppMessageHistoryEventsEdgeSchema.infer

export const WhatsAppMessageDeliveryStatus1Schema = type(
  "'ACCEPTED' | 'DELIVERED' | 'ERROR' | 'READ' | 'SENT'",
).describe('Message delivery status')

export type WhatsAppMessageDeliveryStatus1Schema = typeof WhatsAppMessageDeliveryStatus1Schema.infer

export const ApplicationNode1Schema = type({
  'id?': type('string').describe('Unique identifier for the Meta application'),
  'name?': type('string').describe('Name of the Meta application'),
}).describe('Meta application that processed the delivery status event')

export type ApplicationNode1Schema = typeof ApplicationNode1Schema.infer

export const MessageHistoryEventsResponseSchema = type({
  'data?': type(WhatsAppMessageHistoryEventsEdgeSchema)
    .array()
    .describe('Array of message history event edges'),
  'paging?': PaginationInfoSchema,
}).describe('Paginated response containing message history events')

export type MessageHistoryEventsResponseSchema = typeof MessageHistoryEventsResponseSchema.infer

export const PaginationInfo1Schema = type({
  'cursors?': type({
    'before?': type('string').describe('Cursor for the previous page of results'),
    'after?': type('string').describe('Cursor for the next page of results'),
  }).describe('Pagination cursors for navigation'),
  'previous?': type('string.url').describe('URL for the previous page of results'),
  'next?': type('string.url').describe('URL for the next page of results'),
}).describe('Pagination information for navigating through results')

export type PaginationInfo1Schema = typeof PaginationInfo1Schema.infer

export const WhatsAppBusinessAccountMigrationStatusSchema = type(
  "'ACCEPTED' | 'COMPLETED' | 'INITIATED' | 'REJECTED'",
).describe('Current status of the WhatsApp Business Account migration intent')

export type WhatsAppBusinessAccountMigrationStatusSchema =
  typeof WhatsAppBusinessAccountMigrationStatusSchema.infer

export const WhatsAppBusinessAccountMigrationIntentSchema = type({
  id: type('string').describe('Unique identifier for the migration intent'),
  status: WhatsAppBusinessAccountMigrationStatusSchema,
}).describe('WhatsApp Business Account migration intent details and status')

export type WhatsAppBusinessAccountMigrationIntentSchema =
  typeof WhatsAppBusinessAccountMigrationIntentSchema.infer

export const PreVerifiedPhoneNumberValidationSchema = type({
  'id?': type('string').describe('Unique identifier for the pre-verified phone number'),
  'country_prefix?': type('number.integer >= 1 & number.integer <= 999').describe(
    'Country code prefix for the phone number',
  ),
  'display_phone_number?': type('string').describe('Formatted display version of the phone number'),
  'error_msg?': type('string').describe('Error message if validation failed'),
  is_input_id_valid: type('boolean').describe('Whether the provided phone number ID is valid'),
}).describe('Pre-verified phone number validation details and status')

export type PreVerifiedPhoneNumberValidationSchema =
  typeof PreVerifiedPhoneNumberValidationSchema.infer

export const BusinessPartnerSchema = type({
  id: type('string').describe('Unique identifier for the partner business'),
  name: type('string').describe('Name of the partner business'),
  'created_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 timestamp when the business was created'),
  'updated_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 timestamp when the business was last updated'),
  'verification_status?': type("'not_verified' | 'pending' | 'verified'").describe(
    'Business verification status',
  ),
  'primary_page?': type('string').describe('Primary Facebook Page ID associated with the business'),
  'timezone_id?': type('number.integer').describe('Timezone identifier for the business location'),
  'two_factor_type?': type("'none' | 'admin_required'").describe(
    'Two-factor authentication method configured for the business',
  ),
}).describe('Business entity that has partner access to the pre-verified phone number')

export type BusinessPartnerSchema = typeof BusinessPartnerSchema.infer

export const WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema = type({
  data: type(BusinessPartnerSchema)
    .array()
    .describe('List of partner businesses with access to the pre-verified phone number'),
  'paging?': CursorPagingSchema,
}).describe('Response containing partner businesses for a pre-verified phone number')

export type WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema =
  typeof WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema.infer

export const CursorPaging5Schema = type({
  'cursors?': type({
    'before?': type('string').describe(
      'Cursor pointing to the start of the page of data that has been returned',
    ),
    'after?': type('string').describe(
      'Cursor pointing to the end of the page of data that has been returned',
    ),
  }),
  'next?': type('string').describe('Graph API endpoint URL for the next page of results'),
  'previous?': type('string').describe('Graph API endpoint URL for the previous page of results'),
}).describe('Cursor-based pagination information')

export type CursorPaging5Schema = typeof CursorPaging5Schema.infer

export const PhoneVerificationMethodCodeSchema = type("'SMS' | 'VOICE'").describe(
  'Method for receiving the verification code',
)

export type PhoneVerificationMethodCodeSchema = typeof PhoneVerificationMethodCodeSchema.infer

export const RequestCodeRequest1Schema = type({
  code_method: PhoneVerificationMethodCodeSchema,
  language: type('string').describe(
    'Language/locale code for the verification message. Must be a valid locale identifier.\nThe verification message will be sent in this language if supported.\nSupports various formats including xx_XX, xx-XX, and extended locale codes.\n',
  ),
}).describe('Request body for requesting verification code')

export type RequestCodeRequest1Schema = typeof RequestCodeRequest1Schema.infer

export const RequestCodeResponse1Schema = type({
  success: type('boolean').describe(
    'Indicates whether the verification code request was successful',
  ),
}).describe('Response after successfully requesting verification code')

export type RequestCodeResponse1Schema = typeof RequestCodeResponse1Schema.infer

export const VerifyCodeRequest2Schema = type({
  code: type('string')
    .and(/^[0-9]+$/)
    .narrow((data, ctx) => [...data].length >= 4 || ctx.mustBe('at least 4 characters'))
    .narrow((data, ctx) => [...data].length <= 8 || ctx.mustBe('at most 8 characters'))
    .describe(
      'The numeric verification code received via SMS or voice call.\nThis code is provided after calling the request_code endpoint.\n',
    ),
}).describe('Request payload for verifying OTP code')

export type VerifyCodeRequest2Schema = typeof VerifyCodeRequest2Schema.infer

export const VerifyCodeResponse1Schema = type({
  success: type('boolean').describe('Indicates whether the code verification was successful'),
}).describe('Response indicating successful code verification')

export type VerifyCodeResponse1Schema = typeof VerifyCodeResponse1Schema.infer

export const GraphAPIError9Schema = type({
  error: type({
    message: type('string').describe('Human-readable error message'),
    type: type('string').describe('Error category type'),
    code: type('number.integer').describe('Numeric error code'),
    'error_subcode?': type('number.integer').describe('More specific error subcode when available'),
    'fbtrace_id?': type('string').describe(
      'Unique identifier for debugging and support requests with Meta',
    ),
    'is_transient?': type('boolean').describe(
      'Indicates whether this error is temporary and the request should be retried',
    ),
    'error_user_title?': type('string').describe('User-friendly error title for display purposes'),
    'error_user_msg?': type('string').describe('User-friendly error message for display purposes'),
  }),
}).describe('Standard Graph API error response')

export type GraphAPIError9Schema = typeof GraphAPIError9Schema.infer

export const WhatsAppBusinessSolutionAccessTokenSchema = type({
  access_token: type('string').describe(
    'Granular BISU access token for accessing customer business resources',
  ),
  expires_at: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('Unix timestamp indicating when the access token expires'),
}).describe('Granular BISU access token response for Multi-Partner Solution partners')

export type WhatsAppBusinessSolutionAccessTokenSchema =
  typeof WhatsAppBusinessSolutionAccessTokenSchema.infer

export const WhatsAppBusinessSolution1Schema = type({
  id: type('string').describe('Unique identifier for the WhatsApp Business Solution'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 75 || ctx.mustBe('at most 75 characters'))
    .describe('Human-readable name for the solution (UGC text, 2-75 characters)'),
  status: WhatsAppBusinessSolutionStatusSchema,
  status_for_pending_request: WhatsAppBusinessSolutionPendingStatusSchema,
  'owner_permissions?': type(WhatsAppBusinessAccountPermissionTaskSchema)
    .array()
    .describe('Array of permissions granted to the solution owner'),
}).describe('WhatsApp Business Multi-Partner Solution object with core node fields only')

export type WhatsAppBusinessSolution1Schema = typeof WhatsAppBusinessSolution1Schema.infer

export const WhatsAppBusinessSolutionStatus1Schema = type(
  "'DRAFT' | 'INITIATED' | 'ACTIVE' | 'REJECTED' | 'DEACTIVATED' | 'PENDING_DEACTIVATION'",
).describe('Current status of the WhatsApp Business Solution')

export type WhatsAppBusinessSolutionStatus1Schema =
  typeof WhatsAppBusinessSolutionStatus1Schema.infer

export const WhatsAppBusinessSolutionPendingStatus1Schema = type(
  "'PENDING_ACTIVATION' | 'PENDING_DEACTIVATION' | 'NONE'",
).describe('Status of any pending requests for the solution')

export type WhatsAppBusinessSolutionPendingStatus1Schema =
  typeof WhatsAppBusinessSolutionPendingStatus1Schema.infer

export const GraphAPIError10Schema = type({
  error: type({
    message: type('string').describe('Human-readable error message'),
    type: type("'OAuthException' | 'GraphMethodException' | 'GraphAPIException'").describe(
      'Error type classification',
    ),
    code: type('number.integer').describe('Numeric error code'),
    'error_subcode?': type('number.integer').describe('More specific error subcode'),
    'fbtrace_id?': type('string').describe('Internal trace ID for debugging'),
    'is_transient?': type('boolean').describe('Whether this error might be resolved by retrying'),
    'error_user_title?': type('string').describe('User-friendly error title'),
    'error_user_msg?': type('string').describe('User-friendly error message'),
  }),
}).describe('Standard Graph API error response')

export type GraphAPIError10Schema = typeof GraphAPIError10Schema.infer

export const WhatsAppBusinessSolutionAcceptRequestSchema = type({
  partner_app_id: type('string')
    .and(/^[0-9]+$/)
    .describe(
      'ID of the partner application accepting the solution invitation.\nThis must match the app ID that received the original invitation.\n',
    ),
  'log_session_id?': type('string').describe(
    'Optional session identifier for logging and debugging purposes.\nUsed to track the acceptance flow across multiple API calls.\n',
  ),
}).describe('Request payload for accepting a Multi-Partner Solution invitation')

export type WhatsAppBusinessSolutionAcceptRequestSchema =
  typeof WhatsAppBusinessSolutionAcceptRequestSchema.infer

export const WhatsAppBusinessSolutionPartnerStatusSchema = type(
  "'DRAFT' | 'INITIATED' | 'NOTIFICATION_SENT' | 'ACCEPTED' | 'REJECTED' | 'DEACTIVATED'",
).describe("Current status of the partner's participation in the Multi-Partner Solution")

export type WhatsAppBusinessSolutionPartnerStatusSchema =
  typeof WhatsAppBusinessSolutionPartnerStatusSchema.infer

export const WhatsAppBusinessSolutionAcceptResponseSchema = type({
  solution_id: type('string').describe('ID of the Multi-Partner Solution that was accepted'),
  partner_status: WhatsAppBusinessSolutionPartnerStatusSchema,
  success: type('boolean').describe('Indicates whether the acceptance was successful'),
  'message?': type('string').describe('Human-readable confirmation message'),
  'update_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the acceptance was processed'),
}).describe('Successful response confirming solution acceptance')

export type WhatsAppBusinessSolutionAcceptResponseSchema =
  typeof WhatsAppBusinessSolutionAcceptResponseSchema.infer

export const WhatsAppBusinessSolution2Schema = type({
  id: type('string').describe('Unique identifier for the Multi-Partner Solution'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 75 || ctx.mustBe('at most 75 characters'))
    .describe('Human-readable name of the Multi-Partner Solution'),
  status: WhatsAppBusinessSolutionStatusSchema,
  status_for_pending_request: WhatsAppBusinessSolutionPendingStatusSchema,
  'owner_app?': ApplicationNodeSchema,
  'owner_permissions?': type(WhatsAppBusinessAccountPermissionTaskSchema)
    .array()
    .describe('List of WhatsApp Business Account permissions granted to the solution owner'),
}).describe('Multi-Partner Solution details after rejecting deactivation request')

export type WhatsAppBusinessSolution2Schema = typeof WhatsAppBusinessSolution2Schema.infer

export const GraphAPIError11Schema = type({
  error: type({
    message: type('string').describe('Human-readable error message'),
    type: type('string').describe('Error type classification'),
    code: type('number.integer').describe('Numeric error code'),
    'error_subcode?': type('number.integer').describe('More specific error subcode when available'),
    'fbtrace_id?': type('string').describe(
      'Unique identifier for debugging and support requests with Meta',
    ),
    'is_transient?': type('boolean').describe(
      'Indicates whether this error is temporary and the request should be retried',
    ),
    'error_user_title?': type('string').describe('User-friendly error title for display purposes'),
    'error_user_msg?': type('string').describe('User-friendly error message for display purposes'),
  }),
}).describe('Standard Graph API error response')

export type GraphAPIError11Schema = typeof GraphAPIError11Schema.infer

export const SolutionRejectRequestSchema = type({
  request_type: type("'PARTNERSHIP_REQUEST' | 'DEACTIVATION_REQUEST'").describe(
    'Type of request being rejected',
  ),
  'rejection_reason?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('Optional reason for rejecting the request'),
  'partner_app_id?': type('string')
    .and(/^[0-9]+$/)
    .describe(
      'The app ID of the requesting partner. Required when request_type is PARTNERSHIP_REQUEST, not used for DEACTIVATION_REQUEST',
    ),
}).describe('Request payload for rejecting a Multi-Partner Solution request')

export type SolutionRejectRequestSchema = typeof SolutionRejectRequestSchema.infer

export const SolutionRejectResponseSchema = type({
  success: type('boolean').describe('Indicates whether the rejection was successful'),
  solution_id: type('string').describe('The ID of the Multi-Partner Solution'),
  rejected_request_type: type("'PARTNERSHIP_REQUEST' | 'DEACTIVATION_REQUEST'").describe(
    'Type of request that was rejected',
  ),
  'rejection_timestamp?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 timestamp when the rejection was processed'),
  'partner_app_id?': type('string').describe(
    'App ID of the partner whose request was rejected (for partnership rejections)',
  ),
}).describe('Successful response for solution rejection operation')

export type SolutionRejectResponseSchema = typeof SolutionRejectResponseSchema.infer

export const WhatsAppBusinessSolutionDeactivationRequestSchema = type({
  'reason?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('Optional reason for the deactivation request'),
}).describe('Request payload for sending a Multi-Partner Solution deactivation request')

export type WhatsAppBusinessSolutionDeactivationRequestSchema =
  typeof WhatsAppBusinessSolutionDeactivationRequestSchema.infer

export const WhatsAppBusinessSolutionDeactivationResponseSchema = type({
  success: type('boolean').describe(
    'Indicates whether the deactivation request was successfully submitted',
  ),
  message: type('string').describe('Human-readable message describing the result'),
  'request_id?': type('string').describe('Unique identifier for tracking the deactivation request'),
}).describe('Successful response for deactivation request submission')

export type WhatsAppBusinessSolutionDeactivationResponseSchema =
  typeof WhatsAppBusinessSolutionDeactivationResponseSchema.infer

export const WhatsAppBusinessAccountStatusSchema = type(
  "'ACTIVE' | 'PENDING' | 'RESTRICTED' | 'DISABLED'",
).describe('Current status of the WhatsApp Business Account')

export type WhatsAppBusinessAccountStatusSchema = typeof WhatsAppBusinessAccountStatusSchema.infer

export const WhatsAppBusinessAccountPermissionSchema = type(
  "'MANAGE' | 'DEVELOP' | 'MANAGE_TEMPLATES' | 'MANAGE_PHONE' | 'VIEW_COST' | 'MANAGE_EXTENSIONS' | 'VIEW_PHONE_ASSETS' | 'MANAGE_PHONE_ASSETS' | 'VIEW_TEMPLATES' | 'VIEW_INSIGHTS' | 'RECEIVE_INCOMING_MESSAGES' | 'MANAGE_BILLING' | 'MANAGE_USERS' | 'MESSAGING' | 'FULL_CONTROL'",
).describe('Permission level for WhatsApp Business Account access')

export type WhatsAppBusinessAccountPermissionSchema =
  typeof WhatsAppBusinessAccountPermissionSchema.infer

export const AssignedWhatsAppBusinessAccountSchema = type({
  id: type('string').describe('Unique identifier for the WhatsApp Business Account'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Display name of the WhatsApp Business Account'),
  status: WhatsAppBusinessAccountStatusSchema,
  'assignment_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Date and time when the account was assigned to the user'),
  'permissions?': type(WhatsAppBusinessAccountPermissionSchema)
    .array()
    .describe('List of permissions granted to the user for this account'),
  'business_id?': type('string').describe('Business ID that owns this WhatsApp Business Account'),
  'phone_numbers?': type(PhoneNumberInfoSchema)
    .array()
    .describe('Phone numbers associated with this WhatsApp Business Account'),
}).describe('WhatsApp Business Account assigned to a user')

export type AssignedWhatsAppBusinessAccountSchema =
  typeof AssignedWhatsAppBusinessAccountSchema.infer

export const PhoneNumberInfo1Schema = type({
  'id?': type('string').describe('Phone number ID'),
  'display_phone_number?': type('string').describe('Formatted phone number for display'),
  'verified_name?': type('string').describe('Verified business name for this phone number'),
  'status?': type("'CONNECTED' | 'DISCONNECTED' | 'MIGRATED' | 'PENDING' | 'DELETED'").describe(
    'Status of the phone number',
  ),
}).describe('Phone number information for WhatsApp Business Account')

export type PhoneNumberInfo1Schema = typeof PhoneNumberInfo1Schema.infer

export const AssignedAccountsResponseSchema = type({
  data: type(AssignedWhatsAppBusinessAccountSchema)
    .array()
    .describe('List of assigned WhatsApp Business Accounts'),
  'paging?': PagingInfoSchema,
}).describe('Response containing assigned WhatsApp Business Accounts')

export type AssignedAccountsResponseSchema = typeof AssignedAccountsResponseSchema.infer

export const PagingInfo1Schema = type({
  'cursors?': type({
    'before?': type('string').describe('Cursor for the previous page'),
    'after?': type('string').describe('Cursor for the next page'),
  }),
  'next?': type('string').describe('URL for the next page of results'),
  'previous?': type('string').describe('URL for the previous page of results'),
}).describe('Pagination information for the response')

export type PagingInfo1Schema = typeof PagingInfo1Schema.infer

export const WhatsAppAccountNumberStatusSchema = type(
  "'CONNECTED' | 'DISCONNECTED' | 'UNVERIFIED' | 'PENDING' | 'FLAGGED' | 'RESTRICTED'",
).describe('Current status of the WhatsApp Account Number')

export type WhatsAppAccountNumberStatusSchema = typeof WhatsAppAccountNumberStatusSchema.infer

export const WhatsAppPhoneNumberQualityRatingSchema = type(
  "'GREEN' | 'YELLOW' | 'RED' | 'NA'",
).describe('Quality rating based on message delivery and user feedback')

export type WhatsAppPhoneNumberQualityRatingSchema =
  typeof WhatsAppPhoneNumberQualityRatingSchema.infer

export const WhatsAppCodeVerificationStatusSchema = type("'VERIFIED' | 'UNVERIFIED'").describe(
  'Two-step verification status for the phone number',
)

export type WhatsAppCodeVerificationStatusSchema = typeof WhatsAppCodeVerificationStatusSchema.infer

export const WhatsAppDisplayNameStatusSchema = type(
  "'APPROVED' | 'AVAILABLE_WITHOUT_REVIEW' | 'DECLINED' | 'EXPIRED' | 'PENDING_REVIEW' | 'NONE'",
).describe('Status of the display name associated with the phone number')

export type WhatsAppDisplayNameStatusSchema = typeof WhatsAppDisplayNameStatusSchema.infer

export const WhatsAppBusinessSandboxEligibilitySchema = type("'LIVE' | 'SANDBOX'").describe(
  'Account mode indicating sandbox or live environment',
)

export type WhatsAppBusinessSandboxEligibilitySchema =
  typeof WhatsAppBusinessSandboxEligibilitySchema.infer

export const WhatsAppAccountNumberSchema = type({
  id: type('string').describe('Unique identifier for the WhatsApp Account Number'),
  display_phone_number: type('string').describe(
    'Phone number in international format for display purposes',
  ),
  'verified_name?': type('string').describe('Business name verified for this phone number'),
  status: WhatsAppAccountNumberStatusSchema,
  'quality_rating?': WhatsAppPhoneNumberQualityRatingSchema,
  'country_code?': type('string').describe('ISO 3166-1 alpha-2 country code'),
  'country_dial_code?': type('string').describe('Country dialing code'),
  'code_verification_status?': WhatsAppCodeVerificationStatusSchema,
  'name_status?': WhatsAppDisplayNameStatusSchema,
  'messaging_limit_tier?': type(
    "'TIER_50' | 'TIER_250' | 'TIER_1K' | 'TIER_10K' | 'TIER_100K' | 'TIER_UNLIMITED'",
  ).describe('Current messaging limit tier for the account number'),
  'account_mode?': WhatsAppBusinessSandboxEligibilitySchema,
  'certificate?': type('string').describe(
    'Business certificate information for the account number',
  ),
  'is_official_business_account?': type('boolean').describe(
    'Whether this is an official business account',
  ),
}).describe('WhatsApp Account Number details and configuration')

export type WhatsAppAccountNumberSchema = typeof WhatsAppAccountNumberSchema.infer

export const BusinessNodeSchema = type({
  'id?': type('string').describe('Unique identifier for the business'),
  'name?': type('string').describe('Name of the business'),
}).describe('Business entity associated with the user')

export type BusinessNodeSchema = typeof BusinessNodeSchema.infer

export const AssignedUserTypeSchema = type(
  "'BUSINESS_USER' | 'SYSTEM_USER' | 'PERSONAL_USER'",
).describe('Type of user assignment')

export type AssignedUserTypeSchema = typeof AssignedUserTypeSchema.infer

export const AssignedUserSchema = type({
  id: type('string').describe('Unique identifier for the assigned user'),
  name: type('string').describe('Display name of the assigned user'),
  'business?': BusinessNodeSchema,
  'user_type?': AssignedUserTypeSchema,
}).describe('User assigned to WhatsApp Business Account with permissions')

export type AssignedUserSchema = typeof AssignedUserSchema.infer

export const AssignedUsersSummarySchema = type({
  'total_count?': type('number.integer').describe('Total number of assigned users'),
}).describe('Summary information about assigned users')

export type AssignedUsersSummarySchema = typeof AssignedUsersSummarySchema.infer

export const AssignedUsersResponseSchema = type({
  data: type(AssignedUserSchema).array().describe('Array of assigned users'),
  'paging?': CursorPagingSchema,
  'summary?': AssignedUsersSummarySchema,
}).describe('Response containing list of assigned users with pagination')

export type AssignedUsersResponseSchema = typeof AssignedUsersResponseSchema.infer

export const CursorPaging6Schema = type({
  'cursors?': type({
    'before?': type('string').describe('Cursor pointing to the start of the page of data'),
    'after?': type('string').describe('Cursor pointing to the end of the page of data'),
  }),
  'next?': type('string').describe('Graph API endpoint for the next page of results'),
  'previous?': type('string').describe('Graph API endpoint for the previous page of results'),
}).describe('Cursor-based pagination information')

export type CursorPaging6Schema = typeof CursorPaging6Schema.infer

export const SuccessResponse1Schema = type({
  success: type('boolean').describe('Indicates whether the operation was successful'),
}).describe('Standard success response for write operations')

export type SuccessResponse1Schema = typeof SuccessResponse1Schema.infer

export const BotCommandSchema = type({
  command_name: type('string')
    .and(/^[a-zA-Z0-9_]+$/)
    .narrow((data, ctx) => [...data].length <= 30 || ctx.mustBe('at most 30 characters'))
    .describe('Name of the bot command (without leading slash)'),
  command_description: type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Description of what the command does'),
}).describe('Bot command configuration for automated responses')

export type BotCommandSchema = typeof BotCommandSchema.infer

export const ConversationalAutomationRequestSchema = type({
  'enable_welcome_message?': type('boolean').describe(
    'Whether to enable welcome messages for new conversations',
  ),
  'prompts?': type(
    type(
      type('string')
        .narrow((data, ctx) => [...data].length <= 80 || ctx.mustBe('at most 80 characters'))
        .describe('Individual conversation prompt text'),
    ).array(),
  )
    .and(type('unknown[] <= 3'))
    .describe('List of conversation prompts (ice breakers) to help guide customer interactions'),
  'commands?': type(type(BotCommandSchema).array())
    .and(type('unknown[] <= 30'))
    .describe('List of bot commands for automated responses'),
}).describe('Request payload for configuring conversational automation settings')

export type ConversationalAutomationRequestSchema =
  typeof ConversationalAutomationRequestSchema.infer

export const ConversationalAutomationResponseSchema = type({
  success: type('boolean').describe(
    'Indicates whether the automation configuration was successful',
  ),
}).describe('Response after successfully configuring conversational automation')

export type ConversationalAutomationResponseSchema =
  typeof ConversationalAutomationResponseSchema.infer

export const BusinessRequestStatusSchema = type(
  "'APPROVE' | 'DECLINE' | 'IN_PROGRESS' | 'EXPIRED' | 'PENDING' | 'CANCELED' | 'INVALID'",
).describe('Current status of the business request')

export type BusinessRequestStatusSchema = typeof BusinessRequestStatusSchema.infer

export const BusinessOwnedObjectOnBehalfOfRequestSchema = type({
  id: type('string').describe('Unique identifier for the on-behalf request'),
  status: BusinessRequestStatusSchema,
  business_owned_object: type('string').describe(
    'ID of the business owned object (WhatsApp Business Account) for this request',
  ),
  'receiving_business?': BusinessNodeSchema,
  'requesting_business?': BusinessNodeSchema,
}).describe('On-behalf request details for business owned objects')

export type BusinessOwnedObjectOnBehalfOfRequestSchema =
  typeof BusinessOwnedObjectOnBehalfOfRequestSchema.infer

export const BusinessNode1Schema = type({
  'id?': type('string').describe('Unique identifier for the business'),
  'name?': type('string').describe('Name of the business'),
}).describe('Business entity information')

export type BusinessNode1Schema = typeof BusinessNode1Schema.infer

export const PaginationInfo2Schema = type({
  'cursors?': type({
    'before?': type('string').describe('Cursor pointing to the start of the page'),
    'after?': type('string').describe('Cursor pointing to the end of the page'),
  }),
  'paging?': type({
    'previous?': type('string').describe('URL for the previous page of results'),
    'next?': type('string').describe('URL for the next page of results'),
  }),
}).describe('Pagination information for cursor-based pagination')

export type PaginationInfo2Schema = typeof PaginationInfo2Schema.infer

export const InProgressOnBehalfRequestResponseSchema = type({
  data: type(BusinessOwnedObjectOnBehalfOfRequestSchema)
    .array()
    .describe('Array of in-progress on-behalf requests'),
  'paging?': PaginationInfoSchema,
}).describe('Response containing in-progress on-behalf requests with pagination')

export type InProgressOnBehalfRequestResponseSchema =
  typeof InProgressOnBehalfRequestResponseSchema.infer

export const OBOMobilityIntentNodeSchema = type({
  id: type('string').describe('Unique identifier for the OBO Mobility Intent Node'),
  waba: WhatsAppBusinessAccountSchema,
  solution: WhatsAppBusinessSolutionSchema,
  'status?': type("'PENDING' | 'ACTIVE' | 'COMPLETED' | 'CANCELLED' | 'FAILED'").describe(
    'Current status of the OBO mobility intent',
  ),
  'created_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the OBO mobility intent was created (ISO 8601 format)'),
  'updated_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Timestamp when the OBO mobility intent was last updated (ISO 8601 format)'),
}).describe('WhatsApp Business Account OBO Mobility Intent Node')

export type OBOMobilityIntentNodeSchema = typeof OBOMobilityIntentNodeSchema.infer

export const WhatsAppBusinessAccount2Schema = type({
  id: type('string').describe('WhatsApp Business Account ID'),
  name: type('string').describe('Business account name'),
  'status?': type("'ACTIVE' | 'INACTIVE' | 'PENDING'").describe(
    'Current status of the business account',
  ),
}).describe('WhatsApp Business Account information')

export type WhatsAppBusinessAccount2Schema = typeof WhatsAppBusinessAccount2Schema.infer

export const WhatsAppBusinessSolution3Schema = type({
  id: type('string').describe('Solution ID'),
  name: type('string').describe('Solution name'),
  'partner_id?': type('string').describe('Partner ID associated with the solution'),
  'status?': type("'ACTIVE' | 'INACTIVE' | 'PENDING'").describe('Current status of the solution'),
}).describe('WhatsApp Business Solution information')

export type WhatsAppBusinessSolution3Schema = typeof WhatsAppBusinessSolution3Schema.infer

export const MobilityIntentTypeSchema = type(
  "'INITIATE_TRANSFER' | 'CONFIRM_TRANSFER' | 'CANCEL_TRANSFER' | 'REQUEST_HANDOVER' | 'APPROVE_HANDOVER' | 'REJECT_HANDOVER'",
).describe('Type of mobility intent operation')

export type MobilityIntentTypeSchema = typeof MobilityIntentTypeSchema.infer

export const OBOMobilityIntentRequestSchema = type({
  solution_id: type('string').describe('Unique identifier for the WhatsApp Business Solution'),
  intent_type: MobilityIntentTypeSchema,
  'target_solution_id?': type('string').describe(
    'Target solution ID for mobility operations (required for transfers)',
  ),
  'mobility_reason?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('Reason for the mobility intent'),
  'scheduled_execution_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Scheduled time for mobility execution (ISO 8601 format)'),
  'metadata?': type('unknown').describe('Additional metadata for the mobility operation'),
}).describe('Request payload for OBO mobility intent operations')

export type OBOMobilityIntentRequestSchema = typeof OBOMobilityIntentRequestSchema.infer

export const OBOMobilityIntentResponseSchema = type({
  success: type('boolean').describe('Indicates if the mobility intent operation was successful'),
  mobility_intent_id: type('string').describe('Unique identifier for the mobility intent request'),
  'status?': type(
    "'PENDING' | 'APPROVED' | 'REJECTED' | 'SCHEDULED' | 'IN_PROGRESS' | 'COMPLETED' | 'FAILED'",
  ).describe('Current status of the mobility intent'),
  'estimated_completion_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Estimated completion time for the mobility operation (ISO 8601 format)'),
  'approval_required?': type('boolean').describe(
    'Indicates if additional approval is required for the operation',
  ),
  'next_steps?': type('string[]').describe(
    'List of next steps required to complete the mobility operation',
  ),
}).describe('Response for OBO mobility intent operations')

export type OBOMobilityIntentResponseSchema = typeof OBOMobilityIntentResponseSchema.infer

export const WhatsAppPhoneNumberStatusSchema = type(
  "'PENDING' | 'LINKED' | 'UNLINKED' | 'DELETED' | 'MIGRATED' | 'BANNED' | 'RESTRICTED'",
).describe('Current status of the phone number in the WhatsApp Business Account')

export type WhatsAppPhoneNumberStatusSchema = typeof WhatsAppPhoneNumberStatusSchema.infer

export const WhatsAppBusinessUnifiedCertStatusSchema = type(
  "'APPROVED' | 'NAME_PENDING_REVIEW' | 'NAME_NOT_APPROVED' | 'ACCOUNT_REVIEW_NOT_STARTED' | 'LIMITED_ACCESS'",
).describe('Unified certification status combining business and name verification')

export type WhatsAppBusinessUnifiedCertStatusSchema =
  typeof WhatsAppBusinessUnifiedCertStatusSchema.infer

export const WhatsAppBusinessAccountHostPlatformSchema = type(
  "'CLOUD_API' | 'ON_PREMISE' | 'NOT_APPLICABLE'",
).describe('Platform hosting the WhatsApp Business Account')

export type WhatsAppBusinessAccountHostPlatformSchema =
  typeof WhatsAppBusinessAccountHostPlatformSchema.infer

export const WhatsAppBusinessAccountPhoneNumberSchema = type({
  id: type('string').describe('Unique identifier for the phone number status record'),
  display_phone_number: type('string').describe(
    'Phone number in international format for display purposes',
  ),
  'verified_name?': type('string').describe('Business name verified for this phone number'),
  status: WhatsAppPhoneNumberStatusSchema,
  'quality_rating?': WhatsAppPhoneNumberQualityRatingSchema,
  'country_code?': type('string').describe('ISO 3166-1 alpha-2 country code'),
  'country_dial_code?': type('string').describe('Country dialing code'),
  'code_verification_status?': WhatsAppCodeVerificationStatusSchema,
  'unified_cert_status?': WhatsAppBusinessUnifiedCertStatusSchema,
  'account_mode?': WhatsAppBusinessSandboxEligibilitySchema,
  'host_platform?': WhatsAppBusinessAccountHostPlatformSchema,
  'messaging_limit_tier?': type(
    "'TIER_50' | 'TIER_250' | 'TIER_1K' | 'TIER_10K' | 'TIER_100K' | 'TIER_UNLIMITED'",
  ).describe('Current messaging limit tier for the phone number'),
  'is_official_business_account?': type('boolean').describe(
    'Whether this is an official business account',
  ),
  'username?': type('string | null').describe(
    'WhatsApp username for the business account (if available)',
  ),
}).describe('WhatsApp Business Account phone number details and status information')

export type WhatsAppBusinessAccountPhoneNumberSchema =
  typeof WhatsAppBusinessAccountPhoneNumberSchema.infer

export const WhatsAppPhoneNumberQualityRating1Schema = type(
  "'GREEN' | 'YELLOW' | 'RED' | 'UNKNOWN'",
).describe('Quality rating for the phone number based on messaging patterns')

export type WhatsAppPhoneNumberQualityRating1Schema =
  typeof WhatsAppPhoneNumberQualityRating1Schema.infer

export const WhatsAppCodeVerificationStatus1Schema = type("'VERIFIED' | 'NOT_VERIFIED'").describe(
  'Status of phone number verification code',
)

export type WhatsAppCodeVerificationStatus1Schema =
  typeof WhatsAppCodeVerificationStatus1Schema.infer

export const WhatsAppBusinessSandboxEligibility1Schema = type("'LIVE' | 'SANDBOX'").describe(
  'Account mode indicating sandbox or live environment eligibility',
)

export type WhatsAppBusinessSandboxEligibility1Schema =
  typeof WhatsAppBusinessSandboxEligibility1Schema.infer

export const WhatsAppBusinessAccountPhoneNumbersConnectionSchema = type({
  data: type(WhatsAppBusinessAccountPhoneNumberSchema)
    .array()
    .describe('Array of phone number records'),
  'paging?': CursorPagingSchema,
}).describe('Paginated collection of WhatsApp Business Account phone numbers')

export type WhatsAppBusinessAccountPhoneNumbersConnectionSchema =
  typeof WhatsAppBusinessAccountPhoneNumbersConnectionSchema.infer

export const CursorPaging7Schema = type({
  'cursors?': type({
    'before?': type('string').describe('Cursor pointing to the start of the page'),
    'after?': type('string').describe('Cursor pointing to the end of the page'),
  }),
  'previous?': type('string').describe('URL for the previous page of results'),
  'next?': type('string').describe('URL for the next page of results'),
}).describe('Cursor-based pagination information')

export type CursorPaging7Schema = typeof CursorPaging7Schema.infer

export const PhoneNumberCreateRequestSchema = type({
  phone_number: type('string')
    .and(/^[1-9][0-9]{6,14}$/)
    .describe('Phone number in E.164 format without the + prefix'),
  verified_name: type('string')
    .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
    .narrow((data, ctx) => [...data].length <= 75 || ctx.mustBe('at most 75 characters'))
    .describe('Business name to be verified for this phone number'),
  'cc?': type('string')
    .and(/^[0-9]{1,3}$/)
    .describe('Country code for the phone number'),
  'migrate_phone_number?': type('boolean').describe(
    'Whether this is a phone number migration from on-premises',
  ),
  'preverified_id?': type('string').describe('Pre-verified phone number ID for BSP scenarios'),
}).describe('Request payload for creating a new phone number registration')

export type PhoneNumberCreateRequestSchema = typeof PhoneNumberCreateRequestSchema.infer

export const PhoneNumberCreateResponseSchema = type({
  id: type('string').describe('Unique identifier for the created phone number status record'),
}).describe('Response after successfully creating a phone number registration')

export type PhoneNumberCreateResponseSchema = typeof PhoneNumberCreateResponseSchema.infer

export const WhatsAppScheduleStatusSchema = type(
  "'ACTIVE' | 'INACTIVE' | 'PAUSED' | 'EXPIRED' | 'DRAFT'",
).describe('Current status of the schedule')

export type WhatsAppScheduleStatusSchema = typeof WhatsAppScheduleStatusSchema.infer

export const WhatsAppScheduleTypeSchema = type(
  "'BUSINESS_HOURS' | 'AUTOMATED_RESPONSE' | 'MESSAGE_CAMPAIGN' | 'MAINTENANCE_WINDOW' | 'CUSTOM'",
).describe('Type of schedule configuration')

export type WhatsAppScheduleTypeSchema = typeof WhatsAppScheduleTypeSchema.infer

export const DayOfWeekSchema = type(
  "'MONDAY' | 'TUESDAY' | 'WEDNESDAY' | 'THURSDAY' | 'FRIDAY' | 'SATURDAY' | 'SUNDAY'",
).describe('Day of the week')

export type DayOfWeekSchema = typeof DayOfWeekSchema.infer

export const RecurrencePatternSchema = type({
  'frequency?': "'DAILY' | 'WEEKLY' | 'MONTHLY' | 'YEARLY'",
  'interval?': type('number.integer >= 1').describe('Interval between recurrences'),
  'end_date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('End date for the recurrence pattern'),
}).describe('Pattern for recurring schedules')

export type RecurrencePatternSchema = typeof RecurrencePatternSchema.infer

export const WhatsAppBusinessAccountScheduleSchema = type({
  id: type('string').describe('Unique identifier for the schedule'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Human-readable name for the schedule'),
  status: WhatsAppScheduleStatusSchema,
  schedule_type: WhatsAppScheduleTypeSchema,
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('Optional description of the schedule purpose'),
  'start_time?': type(
    /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
  ).describe('Schedule start time in HH:MM format'),
  'end_time?': type(
    /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
  ).describe('Schedule end time in HH:MM format'),
  'timezone?': type('string').describe('Timezone identifier for the schedule'),
  'days_of_week?': type(DayOfWeekSchema)
    .array()
    .describe('Days of the week when the schedule is active'),
  'created_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 timestamp when the schedule was created'),
  'updated_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 timestamp when the schedule was last updated'),
  'is_active?': type('boolean').describe('Whether the schedule is currently active'),
  'recurrence_pattern?': RecurrencePatternSchema,
}).describe('WhatsApp Business Account schedule configuration and details')

export type WhatsAppBusinessAccountScheduleSchema =
  typeof WhatsAppBusinessAccountScheduleSchema.infer

export const WhatsAppBusinessAccountSchedulesConnectionSchema = type({
  data: type(WhatsAppBusinessAccountScheduleSchema).array().describe('Array of schedule records'),
  'paging?': CursorPagingSchema,
}).describe('Paginated collection of WhatsApp Business Account schedules')

export type WhatsAppBusinessAccountSchedulesConnectionSchema =
  typeof WhatsAppBusinessAccountSchedulesConnectionSchema.infer

export const CursorPaging8Schema = type({
  'cursors?': type({
    'before?': type('string').describe('Cursor pointing to the start of the page'),
    'after?': type('string').describe('Cursor pointing to the end of the page'),
  }),
  'previous?': type('string').describe('URL for the previous page of results'),
  'next?': type('string').describe('URL for the next page of results'),
}).describe('Cursor-based pagination information')

export type CursorPaging8Schema = typeof CursorPaging8Schema.infer

export const ScheduleCreateRequestSchema = type({
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Human-readable name for the schedule'),
  schedule_type: WhatsAppScheduleTypeSchema,
  'description?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('Optional description of the schedule purpose'),
  start_time: type(
    /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
  ).describe('Schedule start time in HH:MM format'),
  end_time: type(
    /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
  ).describe('Schedule end time in HH:MM format'),
  'timezone?': type('string').describe('Timezone identifier for the schedule'),
  'days_of_week?': type(DayOfWeekSchema)
    .array()
    .describe('Days of the week when the schedule is active'),
  'is_active?': type('boolean').describe('Whether the schedule should be active upon creation'),
  'recurrence_pattern?': RecurrencePatternSchema,
}).describe('Request payload for creating a new schedule')

export type ScheduleCreateRequestSchema = typeof ScheduleCreateRequestSchema.infer

export const ScheduleCreateResponseSchema = type({
  id: type('string').describe('Unique identifier for the created schedule'),
}).describe('Response after successfully creating a schedule')

export type ScheduleCreateResponseSchema = typeof ScheduleCreateResponseSchema.infer

export const SetOBOMobilityIntentRequestSchema = type({
  waba_id: type('string')
    .and(/^[0-9]+$/)
    .describe('WhatsApp Business Account ID for which to set OBO mobility intent'),
  'solution_id?': type('string')
    .and(/^[0-9]+$/)
    .describe('Unique identifier for the Multi-Partner Solution'),
  'app_id?': type('string')
    .and(/^[0-9]+$/)
    .describe('Application ID requesting OBO mobility intent'),
  'actor_id?': type('string')
    .and(/^[0-9]+$/)
    .describe('Actor ID performing the OBO mobility intent operation'),
  'client_mutation_id?': type('string')
    .narrow((data, ctx) => [...data].length <= 255 || ctx.mustBe('at most 255 characters'))
    .describe('Client-provided mutation identifier for request tracking'),
}).describe('Request payload for setting OBO mobility intent')

export type SetOBOMobilityIntentRequestSchema = typeof SetOBOMobilityIntentRequestSchema.infer

export const SetOBOMobilityIntentResponseSchema = type({
  success: type('boolean').describe('Indicates if the OBO mobility intent was set successfully'),
  'intent_id?': type('string').describe('Unique identifier for the created OBO mobility intent'),
  'client_mutation_id?': type('string').describe('Client-provided mutation identifier echoed back'),
  'error_msg?': type('string').describe('Error message if the operation failed'),
}).describe('Response for setting OBO mobility intent')

export type SetOBOMobilityIntentResponseSchema = typeof SetOBOMobilityIntentResponseSchema.infer

export const SolutionMigrationIntentSchema = type(
  "'INITIATE_MIGRATION' | 'CANCEL_MIGRATION' | 'CONFIRM_MIGRATION' | 'SCHEDULE_MIGRATION'",
).describe('Intent for solution migration')

export type SolutionMigrationIntentSchema = typeof SolutionMigrationIntentSchema.infer

export const SetSolutionMigrationIntentRequestSchema = type({
  solution_id: type('string')
    .and(/^[0-9]+$/)
    .describe('Unique identifier for the Multi-Partner Solution'),
  migration_intent: SolutionMigrationIntentSchema,
  'target_solution_id?': type('string')
    .and(/^[0-9]+$/)
    .describe('Target solution ID for migration (required for certain migration intents)'),
  'migration_reason?': type('string')
    .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
    .describe('Reason for the migration intent'),
  'scheduled_migration_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Scheduled time for migration execution (ISO 8601 format)'),
}).describe('Request payload for setting solution migration intent')

export type SetSolutionMigrationIntentRequestSchema =
  typeof SetSolutionMigrationIntentRequestSchema.infer

export const SetSolutionMigrationIntentResponseSchema = type({
  success: type('boolean').describe('Indicates if the migration intent was set successfully'),
  migration_intent_id: type('string').describe(
    'Unique identifier for the migration intent request',
  ),
  'status?': type("'PENDING' | 'APPROVED' | 'REJECTED' | 'SCHEDULED'").describe(
    'Current status of the migration intent',
  ),
  'estimated_completion_time?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Estimated completion time for the migration (ISO 8601 format)'),
}).describe('Response for setting solution migration intent')

export type SetSolutionMigrationIntentResponseSchema =
  typeof SetSolutionMigrationIntentResponseSchema.infer

export const SolutionsListSchema = type({
  data: type(WhatsAppBusinessSolutionSchema)
    .array()
    .describe('Array of Multi-Partner Solutions associated with the WABA'),
  'paging?': PagingSchema,
}).describe('Paginated list of Multi-Partner Solutions')

export type SolutionsListSchema = typeof SolutionsListSchema.infer

export const Paging1Schema = type({
  'cursors?': type({
    'before?': type('string').describe(
      'Cursor pointing to the start of the page of data that has been returned',
    ),
    'after?': type('string').describe(
      'Cursor pointing to the end of the page of data that has been returned',
    ),
  }),
  'previous?': type('string').describe('Graph API endpoint URL for the previous page of data'),
  'next?': type('string').describe('Graph API endpoint URL for the next page of data'),
}).describe('Pagination information for cursor-based pagination')

export type Paging1Schema = typeof Paging1Schema.infer

export const GraphAPIError12Schema = type({
  error: type({
    message: type('string').describe('Human-readable error message'),
    type: type('string').describe('Error category type'),
    code: type('number.integer').describe('Numeric error code'),
    'error_subcode?': type('number.integer').describe('More specific error subcode when available'),
    'fbtrace_id?': type('string').describe(
      'Unique identifier for debugging and support requests with Meta',
    ),
    'is_transient?': type('boolean').describe(
      'Indicates whether this error is temporary and the request should be retried',
    ),
    'error_user_title?': type('string').describe('User-friendly error title for display purposes'),
    'error_user_msg?': type('string').describe('User-friendly error message for display purposes'),
  }),
}).describe('Standard Graph API error response')

export type GraphAPIError12Schema = typeof GraphAPIError12Schema.infer

export const WhatsAppBusinessApiData1Schema = type({
  id: type('string').describe('Unique identifier for the subscribed application'),
  name: type('string').describe('Name of the subscribed application'),
  'link?': type('string').describe('URL link to the application'),
}).describe('Application subscription data for WhatsApp Business Account')

export type WhatsAppBusinessApiData1Schema = typeof WhatsAppBusinessApiData1Schema.infer

export const SubscribedApp1Schema = type({
  whatsapp_business_api_data: WhatsAppBusinessApiDataSchema,
  'override_callback_uri?': type('string').describe(
    'Custom webhook callback URL for this subscription',
  ),
}).describe('Subscribed application details')

export type SubscribedApp1Schema = typeof SubscribedApp1Schema.infer

export const SubscribedAppsResponseSchema = type({
  data: type(SubscribedAppSchema).array().describe('Array of subscribed applications'),
}).describe('Response containing list of subscribed applications')

export type SubscribedAppsResponseSchema = typeof SubscribedAppsResponseSchema.infer

export const SubscriptionRequestSchema = type({
  'override_callback_uri?': type('string').describe(
    'Custom webhook callback URL to override app default',
  ),
  'verify_token?': type('string').describe('Verification token for webhook security'),
}).describe('Request body for subscribing to WABA webhooks')

export type SubscriptionRequestSchema = typeof SubscriptionRequestSchema.infer

export const SubscriptionResponseSchema = type({
  success: type('boolean').describe('Indicates whether the subscription operation was successful'),
  'data?': type(SubscribedAppSchema).array().describe('Array containing subscription details'),
}).describe('Response after successful subscription operation')

export type SubscriptionResponseSchema = typeof SubscriptionResponseSchema.infer

export const ActivityTypeSchema = type
  .enumerated(
    'ACCOUNT_CREATED',
    'ACCOUNT_UPDATED',
    'ACCOUNT_DELETED',
    'PHONE_NUMBER_ADDED',
    'PHONE_NUMBER_REMOVED',
    'PHONE_NUMBER_VERIFIED',
    'USER_ADDED',
    'USER_REMOVED',
    'USER_ROLE_CHANGED',
    'PERMISSION_GRANTED',
    'PERMISSION_REVOKED',
    'TEMPLATE_CREATED',
    'TEMPLATE_UPDATED',
    'TEMPLATE_DELETED',
    'WEBHOOK_CONFIGURED',
    'API_ACCESS_GRANTED',
    'API_ACCESS_REVOKED',
    'BILLING_UPDATED',
    'COMPLIANCE_ACTION',
    'SECURITY_EVENT',
  )
  .describe('Type of activity performed on the WhatsApp Business Account')

export type ActivityTypeSchema = typeof ActivityTypeSchema.infer

export const ActorTypeSchema = type(
  "'USER' | 'SYSTEM' | 'API' | 'ADMIN' | 'AUTOMATED_PROCESS'",
).describe('Type of entity that performed the activity')

export type ActorTypeSchema = typeof ActorTypeSchema.infer

export const WhatsAppBusinessAccountActivitySchema = type({
  id: type('string').describe('Unique identifier for the activity record'),
  activity_type: ActivityTypeSchema,
  timestamp: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('ISO 8601 timestamp when the activity occurred'),
  actor_type: ActorTypeSchema,
  'actor_id?': type('string').describe('ID of the user or system that performed the activity'),
  'actor_name?': type('string').describe('Name of the user or system that performed the activity'),
  'description?': type('string').describe('Human-readable description of the activity'),
  'details?': type('unknown').describe('Additional structured details about the activity'),
  'ip_address?': type('string').describe(
    'IP address from which the activity was performed (when available)',
  ),
  'user_agent?': type('string').describe(
    'User agent string from the client that performed the activity',
  ),
}).describe('WhatsApp Business Account activity record')

export type WhatsAppBusinessAccountActivitySchema =
  typeof WhatsAppBusinessAccountActivitySchema.infer

export const ActivityListSchema = type({
  data: type(WhatsAppBusinessAccountActivitySchema).array().describe('Array of activity records'),
  'paging?': PagingSchema,
}).describe('Paginated list of WhatsApp Business Account activities')

export type ActivityListSchema = typeof ActivityListSchema.infer

export const Paging2Schema = type({
  'cursors?': type({
    'before?': type('string').describe('Cursor pointing to the start of the page of data'),
    'after?': type('string').describe('Cursor pointing to the end of the page of data'),
  }),
  'previous?': type('string').describe('Graph API endpoint URL for the previous page of results'),
  'next?': type('string').describe('Graph API endpoint URL for the next page of results'),
}).describe('Pagination information for activity results')

export type Paging2Schema = typeof Paging2Schema.infer

export const WhatsAppBusinessAccountReviewStatusSchema = type(
  "'PENDING' | 'APPROVED' | 'REJECTED' | 'LIMIT_REACHED'",
).describe('Review status of the WhatsApp Business Account')

export type WhatsAppBusinessAccountReviewStatusSchema =
  typeof WhatsAppBusinessAccountReviewStatusSchema.infer

export const WhatsAppBusinessAccountVerificationStatusSchema = type(
  "'VERIFIED' | 'UNVERIFIED' | 'PENDING'",
).describe('Business verification status of the WhatsApp Business Account')

export type WhatsAppBusinessAccountVerificationStatusSchema =
  typeof WhatsAppBusinessAccountVerificationStatusSchema.infer

export const WhatsAppBusinessAccountOwnershipTypeSchema = type(
  "'SELF_OWNED' | 'CLIENT_OWNED' | 'AGENCY_OWNED'",
).describe('Ownership type of the WhatsApp Business Account')

export type WhatsAppBusinessAccountOwnershipTypeSchema =
  typeof WhatsAppBusinessAccountOwnershipTypeSchema.infer

export const WhatsAppBusinessAccount3Schema = type({
  id: type('string').describe('Unique identifier for the WhatsApp Business Account'),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters'))
    .describe('Human-readable name of the WhatsApp Business Account'),
  'timezone_id?': type('string').describe('Timezone identifier for the WhatsApp Business Account'),
  'message_template_namespace?': type('string').describe(
    'Message template namespace for the WhatsApp Business Account',
  ),
  'account_review_status?': WhatsAppBusinessAccountReviewStatusSchema,
  'business_verification_status?': WhatsAppBusinessAccountVerificationStatusSchema,
  'country?': type('string').describe('Country code for the WhatsApp Business Account'),
  'ownership_type?': WhatsAppBusinessAccountOwnershipTypeSchema,
  'primary_business_location?': type('string').describe(
    'Primary business location for the WhatsApp Business Account',
  ),
}).describe('WhatsApp Business Account details and configuration')

export type WhatsAppBusinessAccount3Schema = typeof WhatsAppBusinessAccount3Schema.infer

export const WhatsAppBusinessBotCommandSchema = type({
  command_name: type('string').describe('Name of the bot command'),
  command_description: type('string').describe('Description of what the command does'),
}).describe('Bot command configuration with name and description')

export type WhatsAppBusinessBotCommandSchema = typeof WhatsAppBusinessBotCommandSchema.infer

export const WhatsAppBusinessBotSchema = type({
  id: type('string').describe('Unique identifier for the WhatsApp Business Bot'),
  'prompts?': type('string[]').describe('List of bot prompts and automated responses'),
  'commands?': type(WhatsAppBusinessBotCommandSchema)
    .array()
    .describe('List of available bot commands and their descriptions'),
  'enable_welcome_message?': type('boolean').describe(
    'Whether the welcome message is enabled for this bot',
  ),
}).describe('WhatsApp Business Bot configuration and details')

export type WhatsAppBusinessBotSchema = typeof WhatsAppBusinessBotSchema.infer

export const WhatsAppBusinessProfileNodeSchema = type({
  id: type('string').describe('Unique identifier for the WhatsApp Business Profile'),
  'account_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 75 || ctx.mustBe('at most 75 characters'))
    .describe('Name of the business account'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Business description text'),
  'email?': type('string.email')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Contact email address of the business'),
  'about?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 139 || ctx.mustBe('at most 139 characters'))
    .describe('About section text for the business profile'),
  'address?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Physical address of the business'),
  'vertical?': WhatsAppBusinessVerticalSchema,
  'websites?': type(
    type(
      type('string.url').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
    ).array(),
  )
    .and(type('unknown[] <= 2'))
    .describe('List of website URLs associated with the business'),
  'profile_picture_url?': type('string.url').describe('URL of the business profile picture'),
  'profile_picture_handle?': type('string').describe(
    'Handle of the profile picture for upload operations',
  ),
  'messaging_product?': type("'whatsapp'").describe('The messaging service used'),
}).describe('WhatsApp Business Profile node details and configuration')

export type WhatsAppBusinessProfileNodeSchema = typeof WhatsAppBusinessProfileNodeSchema.infer

export const WhatsAppBusinessProfileUpdateRequest1Schema = type({
  messaging_product: type("'whatsapp'").describe('The messaging service used for the request'),
  'account_name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 75 || ctx.mustBe('at most 75 characters'))
    .describe('Name of the business account'),
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Business description text'),
  'email?': type('string.email')
    .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters'))
    .describe('Contact email address of the business'),
  'about?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 139 || ctx.mustBe('at most 139 characters'))
    .describe('About section text for the business profile'),
  'address?': type('string')
    .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
    .describe('Physical address of the business'),
  'vertical?': WhatsAppBusinessVerticalSchema,
  'websites?': type(
    type(
      type('string.url').narrow(
        (data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'),
      ),
    ).array(),
  )
    .and(type('unknown[] <= 2'))
    .describe('List of website URLs associated with the business'),
  'profile_picture_handle?': type('string').describe(
    'Handle of the profile picture generated from Resumable Upload API',
  ),
}).describe('Request payload for updating WhatsApp Business Profile information')

export type WhatsAppBusinessProfileUpdateRequest1Schema =
  typeof WhatsAppBusinessProfileUpdateRequest1Schema.infer

export const WhatsAppBusinessProfileUpdateResponse1Schema = type({
  'id?': type('string').describe('WhatsApp Business Profile ID that was updated'),
  'success?': type('boolean').describe('Indicates if the update was successful'),
}).describe('Response from updating WhatsApp Business Profile')

export type WhatsAppBusinessProfileUpdateResponse1Schema =
  typeof WhatsAppBusinessProfileUpdateResponse1Schema.infer

export const WhatsAppBusinessVertical1Schema = type
  .enumerated(
    'UNDEFINED',
    'OTHER',
    'AUTO',
    'BEAUTY',
    'APPAREL',
    'EDU',
    'ENTERTAIN',
    'EVENT_PLAN',
    'FINANCE',
    'GROCERY',
    'GOVT',
    'HOTEL',
    'HEALTH',
    'NONPROFIT',
    'PROF_SERVICES',
    'RETAIL',
    'TRAVEL',
    'RESTAURANT',
    'NOT_A_BIZ',
  )
  .describe('Industry vertical classification for the business')

export type WhatsAppBusinessVertical1Schema = typeof WhatsAppBusinessVertical1Schema.infer

export const MetadataSchema = type({
  display_phone_number: type('string').describe('Business display phone number.'),
  phone_number_id: type('string').describe('Business phone number ID.'),
})

export type MetadataSchema = typeof MetadataSchema.infer

export const ContactProfileSchema = type({
  profile: type({
    name: type('string').describe(
      "WhatsApp user's name as it appears in their profile in the WhatsApp client.",
    ),
  }),
  'wa_id?': type('string').describe(
    "WhatsApp user ID. Note that a WhatsApp user's ID and phone number may not always match.",
  ),
})

export type ContactProfileSchema = typeof ContactProfileSchema.infer

export const ContactSharingMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({
    type: "'contacts'",
    contacts: type(ContactObjectSchema)
      .array()
      .describe(
        'Array of contact objects. Many contact object properties may be omitted if the WhatsApp user chooses not to share them, or their device prevents them from being shared.',
      ),
  }),
)

export type ContactSharingMessageSchema = typeof ContactSharingMessageSchema.infer

export const UnsupportedMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({ type: "'unsupported' | 'unknown'", errors: type(ErrorObjectSchema).array() }),
)

export type UnsupportedMessageSchema = typeof UnsupportedMessageSchema.infer

export const ButtonMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({
    type: "'button'",
    context: type({
      from: type('string').describe('Business display phone number.'),
      id: type('string').describe(
        'WhatsApp message ID of the message containing the button the WhatsApp user tapped.',
      ),
    }),
    button: type({
      payload: type('string').describe('Quick-reply button payload.'),
      text: type('string').describe('Quick-reply button label text.'),
    }),
  }),
)

export type ButtonMessageSchema = typeof ButtonMessageSchema.infer

export const InteractiveMessageReplySchema = type(BaseMessagePropertiesSchema).and(
  type({
    type: "'interactive'",
    context: type({
      from: type('string').describe('Business display phone number.'),
      id: type('string').describe(
        'WhatsApp message ID of the message containing the interactive component the user tapped.',
      ),
    }),
    interactive: type({
      type: type("'list_reply' | 'button_reply'").describe(
        'Type of interactive reply (list_reply or button_reply).',
      ),
    }),
  }),
)

export type InteractiveMessageReplySchema = typeof InteractiveMessageReplySchema.infer

export const OrderMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({
    type: "'order'",
    order: type({
      catalog_id: type('string').describe('Product catalog ID.'),
      text: type('string').describe('Empty string.'),
      product_items: type(
        type({
          product_retailer_id: type('string').describe('Product ID.'),
          quantity: type('number.integer').describe('Product quantity.'),
          item_price: type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .describe('Individual product price.'),
          currency: type('string').describe('Catalog currency code.'),
        }),
      ).array(),
    }),
  }),
)

export type OrderMessageSchema = typeof OrderMessageSchema.infer

export const IncomingMessageSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(
                type(
                  type(
                    type(
                      type(type(TextMessageSchema).and({ type: "'text'" })).or(
                        type(ReactionMessageSchema).and({ type: "'reaction'" }),
                      ),
                    ).or(type(AudioMessageSchema).and({ type: "'audio'" })),
                  ).or(type(DocumentMessageSchema).and({ type: "'document'" })),
                ).or(type(ImageMessageSchema).and({ type: "'image'" })),
              ).or(type(StickerMessageSchema).and({ type: "'sticker'" })),
            ).or(type(VideoMessageSchema).and({ type: "'video'" })),
          ).or(type(LocationMessageSchema).and({ type: "'location'" })),
        ).or(type(ContactSharingMessageSchema).and({ type: "'contacts'" })),
      ).or(type(UnsupportedMessageSchema).and({ type: "'unsupported' | 'unknown'" })),
    ).or(type(ButtonMessageSchema).and({ type: "'button'" })),
  ).or(type(InteractiveMessageReplySchema).and({ type: "'interactive'" })),
).or(type(OrderMessageSchema).and({ type: "'order'" }))

export type IncomingMessageSchema = typeof IncomingMessageSchema.infer

export const IncomingMessageValueGeneralSchema = type({
  messaging_product: type('string').describe("Always 'whatsapp'."),
  metadata: MetadataSchema,
  contacts: type(ContactProfileSchema)
    .array()
    .describe(
      'Array of contact profiles for the sender. Included for all non-system incoming messages.',
    ),
  messages: type(IncomingMessageSchema)
    .array()
    .describe("Array of message objects. The structure varies based on the 'type' property."),
})

export type IncomingMessageValueGeneralSchema = typeof IncomingMessageValueGeneralSchema.infer

export const SystemMessageSchema = type(BaseMessagePropertiesSchema).and(
  type({
    type: "'system'",
    system: type({
      body: type('string').describe(
        'Description of the system change (e.g., user changed number).',
      ),
      'wa_id?': type('string').describe(
        "The user's WhatsApp ID. On user_changed_number messages this is the new phone number. Omitted when the user has no phone number visible to the business.",
      ),
      type: type("'user_changed_number' | 'user_changed_user_id'").describe(
        "Type of system message. user_changed_number reports a change to the user's phone number and carries the new number. user_changed_user_id reports a change to the user's business-scoped user ID, with no phone number included.",
      ),
      'user_id?': type('string').describe(
        "The user's current business-scoped user ID (BSUID). Omitted when business-scoped user IDs are not enabled for the business.",
      ),
      'parent_user_id?': type('string').describe(
        "The user's current business-scoped user ID (BSUID) scoped to the parent business portfolio. Omitted when the business is not onboarded to parent-scoped IDs.",
      ),
      'previous_user_id?': type('string').describe(
        'The business-scoped user ID (BSUID) the user had before the change. Omitted when the previous BSUID is unavailable.',
      ),
      'previous_parent_user_id?': type('string').describe(
        'The parent-scoped business-scoped user ID (BSUID) the user had before the change. Omitted when the previous parent BSUID is unavailable.',
      ),
    }),
  }),
)

export type SystemMessageSchema = typeof SystemMessageSchema.infer

export const IncomingMessageValueSystemSchema = type({
  messaging_product: type('string').describe("Always 'whatsapp'."),
  metadata: MetadataSchema,
  messages: type(SystemMessageSchema)
    .array()
    .describe("Array containing only 'system' message objects."),
})

export type IncomingMessageValueSystemSchema = typeof IncomingMessageValueSystemSchema.infer

export const ConversationOriginSchema = type({ 'type?': 'string' })

export type ConversationOriginSchema = typeof ConversationOriginSchema.infer

export const ConversationSchema = type({
  'id?': 'string',
  'expiration_timestamp?': 'string',
  'origin?': ConversationOriginSchema,
})

export type ConversationSchema = typeof ConversationSchema.infer

export const PricingSchema = type({
  'billable?': 'boolean',
  'pricing_model?': "'CBP' | 'PMP'",
  'category?': 'string',
})

export type PricingSchema = typeof PricingSchema.infer

export const ErrorDataSchema = type({ 'details?': 'string' })

export type ErrorDataSchema = typeof ErrorDataSchema.infer

export const StatusErrorSchema = type({
  'code?': 'number.integer',
  'title?': 'string',
  'message?': 'string',
  'error_data?': ErrorDataSchema,
  'href?': 'string',
})

export type StatusErrorSchema = typeof StatusErrorSchema.infer

export const StatusesSchema = type({
  id: type('string').describe('Unique WhatsApp message ID the status is associated with.'),
  status: "'sent' | 'delivered' | 'read' | 'failed'",
  timestamp: 'string',
  recipient_id: type('string').describe('Recipeint phone number.'),
  'group_id?': type('string').describe('Group ID if the message was sent to a group.'),
  'conversation?': ConversationSchema,
  'pricing?': PricingSchema,
  'errors?': type(StatusErrorSchema).array(),
})

export type StatusesSchema = typeof StatusesSchema.infer

export const StatusMessageValueSchema = type({
  messaging_product: type('string').describe("Always 'whatsapp'."),
  metadata: MetadataSchema,
  statuses: type(StatusesSchema).array().describe('Array of status objects.'),
})

export type StatusMessageValueSchema = typeof StatusMessageValueSchema.infer

export const GroupParticipantSchema = type({
  'input?': type('string').describe('Input phone number or WhatsApp ID'),
  'wa_id?': type('string').describe('WhatsApp ID of the participant'),
})

export type GroupParticipantSchema = typeof GroupParticipantSchema.infer

export const GroupProfilePictureSchema = type({
  'mime_type?': type('string').describe('MIME type of the profile picture'),
  'sha256?': type('string').describe('SHA256 hash of the profile picture'),
})

export type GroupProfilePictureSchema = typeof GroupProfilePictureSchema.infer

export const GroupsSchema = type({
  timestamp: type('number.integer').describe('Unix timestamp of the group event'),
  group_id: type('string').describe('Unique identifier for the group'),
  type: type(
    "'group_create' | 'group_delete' | 'group_settings_update' | 'group_add_participants' | 'group_remove_participants'",
  ).describe('Type of group event'),
  request_id: type('string').describe('Unique identifier for the request'),
  'subject?': type('string').describe('Group subject/name'),
  'description?': type('string').describe('Group description'),
  'added_participants?': type(GroupParticipantSchema)
    .array()
    .describe('List of participants added to the group'),
  'removed_participants?': type(GroupParticipantSchema)
    .array()
    .describe('List of participants removed from the group'),
  'profile_picture?': GroupProfilePictureSchema.describe('Group profile picture information'),
})

export type GroupsSchema = typeof GroupsSchema.infer

export const GroupValueSchema = type({
  messaging_product: type('string').describe("Always 'whatsapp'."),
  metadata: MetadataSchema,
  groups: type(GroupsSchema).array().describe('Array of group objects.'),
})

export type GroupValueSchema = typeof GroupValueSchema.infer

export const ChangeSchema = type({
  value: type(
    type(type(IncomingMessageValueGeneralSchema).or(IncomingMessageValueSystemSchema)).or(
      StatusMessageValueSchema,
    ),
  ).or(GroupValueSchema),
  field: type(
    "'messages' | 'group_lifecycle_update' | 'group_settings_update' | 'group_participant_update'",
  ).describe(
    'The field indicate to what object is the webhook related:\n- messages: the webhook is related to messages from consumer or status of message sent by business to consumer.\n- group_lifecycle_update: the webhook is related to group creation and deletion.\n- group_settings_update: the webhook is related to group settings update.\n- group_participant_update: the webhook is related to participants joining and leaving the groups.\n',
  ),
})

export type ChangeSchema = typeof ChangeSchema.infer

export const EntrySchema = type({
  id: type('string').describe('WhatsApp Business Account ID.'),
  changes: type(ChangeSchema).array(),
})

export type EntrySchema = typeof EntrySchema.infer

export const WebhookPayloadSchema = type({
  object: type('string').describe("Always 'whatsapp_business_account' for these webhooks."),
  entry: type(EntrySchema).array(),
})

export type WebhookPayloadSchema = typeof WebhookPayloadSchema.infer

export const BaseMessageProperties1Schema = type({
  from: type('string').describe(
    "WhatsApp user phone number. Note that a WhatsApp user's phone number and ID may not always match.",
  ),
  id: type('string').describe('Unique WhatsApp message ID.'),
  timestamp: type('string').describe('Unix timestamp indicating when the webhook was triggered.'),
})

export type BaseMessageProperties1Schema = typeof BaseMessageProperties1Schema.infer

export const ContextObjectSchema = type({
  from: type('string').describe('Business display phone number.'),
  id: type('string').describe(
    'WhatsApp message ID of the message the user used to access the "Message business" button.',
  ),
  referred_product: type({
    catalog_id: type('string').describe('Product catalog ID.'),
    product_retailer_id: type('string').describe('Product ID.'),
  }),
}).describe('Only included if message via a "Message business" button.')

export type ContextObjectSchema = typeof ContextObjectSchema.infer

export const ReferralObjectSchema = type({
  source_url: type('string').describe('Ad URL.'),
  source_id: type('string').describe('Ad ID.'),
  source_type: "'ad' | 'post'",
  body: type('string').describe('Ad primary text.'),
  headline: type('string').describe('Ad headline.'),
  media_type: "'image' | 'video'",
  'image_url?': type('string').describe('Only included for image media_type.'),
  'video_url?': type('string').describe('Only included for video media_type.'),
  'thumbnail_url?': type('string').describe('Only included for video media_type.'),
  ctwa_clid: type('string').describe('Ad click ID.'),
  'welcome_message?': type({ text: type('string').describe('Ad greeting text.') }),
}).describe('Only included if message via a Click to WhatsApp ad.')

export type ReferralObjectSchema = typeof ReferralObjectSchema.infer

export const TextMessage2Schema = type(BaseMessagePropertiesSchema).and(
  type({
    type: "'text'",
    text: type({ body: type('string').describe('Text body of the message.') }),
    'context?': ContextObjectSchema,
    'referral?': ReferralObjectSchema,
  }),
)

export type TextMessage2Schema = typeof TextMessage2Schema.infer

export const ReactionMessage1Schema = type(BaseMessagePropertiesSchema).and(
  type({
    type: "'reaction'",
    reaction: type({
      message_id: type('string').describe(
        'WhatsApp message ID of the message the WhatsApp user reacted to.',
      ),
      emoji: type('string').describe('Emoji sent by the WhatsApp user as a reaction.'),
    }),
  }),
)

export type ReactionMessage1Schema = typeof ReactionMessage1Schema.infer

export const MediaMessagePropertiesSchema = type({
  mime_type: type('string').describe('Media asset MIME type.'),
  sha256: type('string').describe('Media asset SHA-256 hash.'),
  id: type('string').describe(
    'Media asset ID. A GET request on this ID can provide the asset URL.',
  ),
})

export type MediaMessagePropertiesSchema = typeof MediaMessagePropertiesSchema.infer

export const AudioMessage1Schema = type(BaseMessagePropertiesSchema).and(
  type({
    type: "'audio'",
    audio: type(MediaMessagePropertiesSchema).and(
      type({
        voice: type('boolean').describe(
          'Boolean indicating if audio is a recording made with the WhatsApp client voice recording feature (true) or not (false).',
        ),
      }),
    ),
  }),
)

export type AudioMessage1Schema = typeof AudioMessage1Schema.infer

export const DocumentMessage1Schema = type(BaseMessagePropertiesSchema).and(
  type({
    type: "'document'",
    document: type(MediaMessagePropertiesSchema).and(
      type({ filename: type('string').describe('Media asset filename.') }),
    ),
  }),
)

export type DocumentMessage1Schema = typeof DocumentMessage1Schema.infer

export const ImageMessage1Schema = type(BaseMessagePropertiesSchema).and(
  type({
    type: "'image'",
    image: type(MediaMessagePropertiesSchema).and(
      type({ 'caption?': type('string').describe('Media asset caption text.') }),
    ),
  }),
)

export type ImageMessage1Schema = typeof ImageMessage1Schema.infer

export const StickerMessage1Schema = type(BaseMessagePropertiesSchema).and(
  type({
    type: "'sticker'",
    sticker: type(MediaMessagePropertiesSchema).and(
      type({
        animated: type('boolean').describe(
          'Boolean indicating if the sticker is animated (true) or not (false).',
        ),
      }),
    ),
  }),
)

export type StickerMessage1Schema = typeof StickerMessage1Schema.infer

export const VideoMessage1Schema = type(BaseMessagePropertiesSchema).and(
  type({
    type: "'video'",
    video: type(MediaMessagePropertiesSchema).and(
      type({ 'caption?': type('string').describe('Media asset caption text.') }),
    ),
  }),
)

export type VideoMessage1Schema = typeof VideoMessage1Schema.infer

export const LocationMessage1Schema = type(BaseMessagePropertiesSchema).and(
  type({
    type: "'location'",
    location: type({
      address: type('string').describe('Location address.'),
      latitude: type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Location latitude.'),
      longitude: type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Location longitude.'),
      name: type('string').describe('Location name.'),
      'url?': type('string').describe(
        'Location URL. Usually only included for business locations.',
      ),
    }),
  }),
)

export type LocationMessage1Schema = typeof LocationMessage1Schema.infer

export const ContactObject1Schema = type({
  'addresses?': type(
    type({
      'city?': type('string').describe('City mentioned in the contact address'),
      'country?': type('string').describe('Country mentioned in the contact address'),
      'country_code?': type('string').describe('ISO country code for the contact address'),
      'state?': type('string').describe('State mentioned in the contact address'),
      'street?': type('string').describe('Street mentioned in the contact address'),
      'type?': type('string').describe('Type of address, such as home or work'),
      'zip?': type('string').describe('Zip code in the contact address'),
    }),
  ).array(),
  'birthday?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ).describe('Contact birthday (YYYY-MM-DD).'),
  'emails?': type(
    type({
      'email?': type('string.email').describe('Email address of the contact'),
      'type?': type('string').describe('Type of email, such as personal or work'),
    }),
  ).array(),
  'name?': type({
    formatted_name: type('string').describe("Contact's formatted name"),
    'first_name?': type('string').describe('Contact’s first name'),
    'last_name?': type('string').describe('Contact’s last name'),
    'middle_name?': type('string').describe('Contact’s middle name'),
    'suffix?': type('string').describe('Contact’s name suffix'),
    'prefix?': type('string').describe('Contact’s name prefix'),
  }),
  'org?': type({
    'company?': type('string').describe('Name of the company where the contact works'),
    'department?': type('string').describe('Name of the department where the contact works'),
    'title?': type('string').describe("Contact's job title"),
  }),
  'phones?': type(
    type({
      'phone?': type('string').describe('Contact’s Phone number'),
      'wa_id?': type('string').describe(
        "Contact's WhatsApp Number. Note that a WhatsApp user's ID and phone number may not always match.",
      ),
      'type?': type('string').describe(
        'Type of phone number. For example, cell, mobile, main, iPhone, home, work, etc.',
      ),
    }),
  ).array(),
  'urls?': type(
    type({
      'url?': type('string.url').describe(
        'Website URL associated with the contact or their company',
      ),
      'type?': type('string').describe(
        'Type of website. For example, company, work, personal, Facebook Page, Instagram, etc.',
      ),
    }),
  ).array(),
})

export type ContactObject1Schema = typeof ContactObject1Schema.infer

export const ErrorObject2Schema = type({
  code: type('number.integer').describe('Error code.'),
  title: type('string').describe('Error code title.'),
  message: type('string').describe('Error code message.'),
  error_data: type({ details: type('string').describe('Error code details.') }),
  'href?': type('string.url').describe('Link to error code documentation.'),
})

export type ErrorObject2Schema = typeof ErrorObject2Schema.infer

export const InteractiveListReplyContentSchema = type({
  list_reply: type({
    id: type('string').describe('Row ID.'),
    title: type('string').describe('Row title.'),
    description: type('string').describe('Row description.'),
  }),
})

export type InteractiveListReplyContentSchema = typeof InteractiveListReplyContentSchema.infer

export const InteractiveButtonReplyContentSchema = type({
  button_reply: type({
    id: type('string').describe('Button ID.'),
    title: type('string').describe('Button label text.'),
  }),
})

export type InteractiveButtonReplyContentSchema = typeof InteractiveButtonReplyContentSchema.infer
