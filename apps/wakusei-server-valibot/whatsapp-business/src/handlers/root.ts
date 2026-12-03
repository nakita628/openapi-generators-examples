import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  ActivityListSchema,
  AddPhoneNumbersResponseSchema,
  AssignedAccountsResponseSchema,
  AssignedUsersResponseSchema,
  BlockUsersDataSchema,
  BotCommandSchema,
  BusinessComplianceInfoSchema,
  BusinessEntityTypeSchema,
  CallPermissionCheckResponsePayloadSchema,
  CallResponsePayloadSchema,
  CallTerminateResponsePayloadSchema,
  ClientWhatsAppBusinessAccountsResponseSchema,
  ConnectedClientBusinessesResponseSchema,
  ConversationalAutomationResponseSchema,
  CustomerCareUpdateDetailsSchema,
  DayOfWeekSchema,
  DeleteQrCodeResponseSchema,
  DeregisterResponseSchema,
  EncryptedMessageResponseSchema,
  ErrorSchema,
  GetBlockedUsersDataSchema,
  GrievanceOfficerUpdateDetailsSchema,
  GroupInfoSchema,
  InProgressOnBehalfRequestResponseSchema,
  MMLiteOnboardingRequestSchema,
  MarketingMessageResponsePayloadSchema,
  MessageHistoryEventsResponseSchema,
  MessageHistoryResponseSchema,
  MessageResponsePayloadSchema,
  MessageResponseSchema,
  MobilityIntentTypeSchema,
  OBOMobilityIntentNodeSchema,
  OBOMobilityIntentResponseSchema,
  OfficialBusinessAccountStatusSchema,
  OfficialBusinessAccountUpdateResponseSchema,
  PagingInfoSchema,
  PhoneNumberAvailabilityStatusSchema,
  PhoneNumberCreateResponseSchema,
  PhoneNumberInfoSchema,
  PhoneNumberSettingsResponseSchema,
  PhoneNumberVerificationStatusSchema,
  PreVerifiedPhoneNumberShareResponseSchema,
  PreVerifiedPhoneNumberValidationSchema,
  PreVerifiedPhoneNumbersResponseSchema,
  QrCodeListSchema,
  QrCodeResponseSchema,
  RecurrencePatternSchema,
  RequestCodeResponseSchema,
  ScheduleCreateResponseSchema,
  SetOBOMobilityIntentResponseSchema,
  SetSolutionMigrationIntentResponseSchema,
  SolutionMigrationIntentSchema,
  SolutionRejectResponseSchema,
  SolutionsListSchema,
  SubscribedAppsResponseSchema,
  SubscriptionResponseSchema,
  SuccessResponseSchema,
  TemplateObjectSchema,
  UnblockUsersDataSchema,
  VerifyCodeResponseSchema,
  WAAPIBusinessGlobalSearchStateStatusSchema,
  WebhookConfigurationSchema,
  WhatsAppAccountNumberSchema,
  WhatsAppBusinessAccountBackupSchema,
  WhatsAppBusinessAccountConfigurablePermissionTaskSchema,
  WhatsAppBusinessAccountMigrationIntentSchema,
  WhatsAppBusinessAccountPhoneNumbersConnectionSchema,
  WhatsAppBusinessAccountSchedulesConnectionSchema,
  WhatsAppBusinessAccountSchema,
  WhatsAppBusinessAccountToNumberStatusSchema,
  WhatsAppBusinessAccountsConnectionSchema,
  WhatsAppBusinessApiDataSchema,
  WhatsAppBusinessBotSchema,
  WhatsAppBusinessEncryptionInfoSchema,
  WhatsAppBusinessEncryptionUploadResponseSchema,
  WhatsAppBusinessPhoneNumberRegistrationResponseSchema,
  WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema,
  WhatsAppBusinessProfileNodeSchema,
  WhatsAppBusinessProfileResponseSchema,
  WhatsAppBusinessProfileUpdateResponseSchema,
  WhatsAppBusinessSolutionAcceptResponseSchema,
  WhatsAppBusinessSolutionAccessTokenSchema,
  WhatsAppBusinessSolutionApplicationRoleSchema,
  WhatsAppBusinessSolutionCreateResponseSchema,
  WhatsAppBusinessSolutionDeactivationResponseSchema,
  WhatsAppBusinessSolutionSchema,
  WhatsAppBusinessSolutionsResponseSchema,
  WhatsAppBusinessTypeSchema,
  WhatsAppBusinessVerticalSchema,
  WhatsAppDataLocalizationRegionSchema,
  WhatsAppMessageDeliveryStatusSchema,
  WhatsAppScheduleTypeSchema,
} from '../components'

export const getVersionApplicationIDConnectedClientBusinesses = os
  .route({
    method: 'GET',
    path: '/{Version}/{Application-ID}/connected_client_businesses',
    tags: ['Application Business Connections'],
    summary: 'Get Connected Client Businesses',
    description:
      'Retrieve a list of client businesses connected to the specified application.\n\n\n**Use Cases:**\n- Monitor application-business client relationships\n- Verify connected business configurations\n- Retrieve business connection status and details\n- Manage client business access and permissions\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nBusiness connection data can be cached for moderate periods, but status information may change.\nImplement appropriate cache invalidation strategies.\n',
    successDescription: 'Successfully retrieved connected client businesses',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Application-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      fields: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
    }),
  )
  .output(ConnectedClientBusinessesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionApplicationIDWhatsappBusinessSolution = os
  .route({
    method: 'POST',
    path: '/{Version}/{Application-ID}/whatsapp_business_solution',
    tags: ['Multi-Partner Solutions', 'WhatsApp Business API'],
    summary: 'Create Multi-Partner Solution',
    description:
      'Create a new Multi-Partner Solution that defines permission distribution between\na solution owner app and a partner app for WhatsApp Business messaging collaboration.\n\n\n**Permission Logic:**\n- Only one partner (owner or partner app) can have MESSAGING permission\n- At least one partner must have MESSAGING permission\n- Both partners automatically receive default solution partner permissions\n- Empty permission arrays indicate no configurable permissions for that partner\n\n\n**Solution Lifecycle:**\n- Solutions are created with INITIATED status\n- Require subsequent activation workflow through solution management\n- Can be managed through Partner Dashboard or solution management APIs\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply with WhatsApp Business Management throttling.\nUse appropriate retry logic with exponential backoff for rate-limited requests.\n\n\n**Validation:**\n- Partner app must be accessible and have proper capabilities\n- Permission combinations are validated against business logic rules\n- Solution names must meet length and content requirements\n',
    successDescription:
      'Multi-Partner Solution created successfully. The solution is created with INITIATED status\nand can be managed through subsequent API calls or Partner Dashboard.\n',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Application-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      owner_permissions: v.pipe(
        v.pipe(v.array(WhatsAppBusinessAccountConfigurablePermissionTaskSchema), v.maxLength(1)),
        v.description(
          'Configurable permissions granted to the solution owner app. Currently supports\nonly MESSAGING permission. Use empty array if owner should not have configurable permissions.\n',
        ),
        v.metadata({ examples: [['MESSAGING']] }),
      ),
      partner_app_id: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        v.description(
          'Facebook Application ID of the partner app that will participate in this solution.\nMust be a valid application ID accessible to the requesting entity.\n',
        ),
        v.metadata({ examples: ['9876543210987654'] }),
      ),
      partner_permissions: v.pipe(
        v.pipe(v.array(WhatsAppBusinessAccountConfigurablePermissionTaskSchema), v.maxLength(1)),
        v.description(
          'Configurable permissions granted to the partner app. Currently supports\nonly MESSAGING permission. Use empty array if partner should not have configurable permissions.\n',
        ),
        v.metadata({ examples: [[]] }),
      ),
      solution_name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(75)),
        v.description(
          'Human-readable name for the Multi-Partner Solution. Used for identification\nand management purposes in partner dashboards and solution management interfaces.\n',
        ),
        v.metadata({ examples: ['E-commerce Integration Solution'] }),
      ),
    }),
  )
  .output(WhatsAppBusinessSolutionCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionApplicationIDWhatsappBusinessSolutions = os
  .route({
    method: 'GET',
    path: '/{Version}/{Application-ID}/whatsapp_business_solutions',
    tags: ['Multi-Partner Solutions'],
    summary: 'Get Multi-Partner Solutions for Application',
    description:
      "Retrieve all WhatsApp Business Multi-Partner Solutions associated with the specified application.\nThis includes both solutions owned by the application and solutions where the application\nacts as a partner.\n\n\n**Use Cases:**\n- Retrieve all solutions for an application's portfolio management\n- Filter solutions by ownership role (owner vs partner)\n- Monitor solution lifecycle and status changes across multiple solutions\n- Verify solution configuration before business onboarding operations\n- Check pending approval requests and status transitions\n\n\n**Filtering:**\nUse the `role` parameter to filter solutions by the application's relationship:\n- `OWNER`: Only solutions owned by this application\n- `PARTNER`: Only solutions where this application is a partner\n- No role parameter: All solutions (both owned and partnered)\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nSolution details can be cached for short periods, but status information may change\nfrequently during transitions. Implement appropriate cache invalidation strategies.\n",
    successDescription: 'Successfully retrieved Multi-Partner Solutions for the application',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Application-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      role: v.optional(WhatsAppBusinessSolutionApplicationRoleSchema),
      fields: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
    }),
  )
  .output(WhatsAppBusinessSolutionsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionBusinessIDAddPhoneNumbers = os
  .route({
    method: 'POST',
    path: '/{Version}/{Business-ID}/add_phone_numbers',
    tags: ['Business Phone Numbers'],
    summary: 'Add Phone Number to Business Account',
    description:
      "Add a preverified phone number to a WhatsApp Business Account. This endpoint is used by\nPartners to create a pool of Partner owned numbers that end clients\ncan purchase.\n\n**Use Cases:**\n- Add new phone numbers to scale messaging operations\n- Set up phone numbers for different business locations\n- Manage phone number inventory for business messaging\n- Configure phone numbers for specific messaging workflows\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Phone Number Requirements:**\n- Must be in E.164 format (e.g., +1234567890)\n- Must not be already registered to another WhatsApp Business Account\n- Must be capable of receiving SMS for verification\n- Must comply with WhatsApp's business messaging policies\n",
    successDescription: 'Phone number successfully added',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Business-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      phone_number: v.pipe(
        v.string(),
        v.description(
          'Phone number to add to the business account. Accepts E.164 format or formatted numbers\nwith spaces, hyphens, and parentheses (e.g., +1234567890, +1 (631) 555-1000, +1-631-555-1000).\nThe phone number will be normalized and validated by the endpoint.\n',
        ),
        v.metadata({ examples: ['+1234567890'] }),
      ),
    }),
  )
  .output(AddPhoneNumbersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionBusinessID = os
  .route({
    method: 'GET',
    path: '/{Version}/{Business-ID}',
    tags: ['Business Portfolio'],
    summary: 'Get Business Portfolio (Specific Fields)',
    description:
      'Endpoint reference: [Business](https://developers.facebook.com/docs/marketing-api/reference/business/)',
    successDescription: 'Example response',
  })
  .input(
    v.object({
      Version: v.string(),
      'Business-ID': v.string(),
      fields: v.optional(v.pipe(v.string(), v.metadata({ examples: ['id,name,timezone_id'] }))),
    }),
  )
  .output(
    v.partial(
      v.object({
        id: v.pipe(v.string(), v.metadata({ examples: ['506914307656634'] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['Lucky Shrub'] })),
        timezone_id: v.pipe(v.number(), v.metadata({ examples: [0] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionBusinessIDPreverifiedNumbers = os
  .route({
    method: 'GET',
    path: '/{Version}/{Business-ID}/preverified_numbers',
    tags: ['Pre-Verified Phone Numbers'],
    summary: 'Get Pre-Verified Phone Numbers',
    description:
      'Retrieve pre-verified phone numbers available for use with the specified business.\nThis endpoint provides information about phone numbers that have been pre-verified\nand are ready for immediate use with WhatsApp Business messaging operations.\n\n**Use Cases:**\n- Retrieve available pre-verified phone numbers for business messaging setup\n- Check verification status and availability of phone numbers\n- Monitor pre-verified phone number inventory\n- Validate phone number options before WhatsApp Business Account configuration\n- Facilitate quick business messaging setup with pre-verified numbers\n\n**Filtering and Pagination:**\n- Results can be filtered by verification status, availability, and country\n- Cursor-based pagination is supported for large result sets\n- Default page size is 25 items, maximum is 100 items per page\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Caching:**\nPhone number information can be cached for short periods, but availability status\nmay change frequently. Implement appropriate cache invalidation strategies.\n',
    successDescription: 'Successfully retrieved pre-verified phone numbers',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Business-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      fields: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
      verification_status: v.optional(PhoneNumberVerificationStatusSchema),
      availability_status: v.optional(PhoneNumberAvailabilityStatusSchema),
      country_code: v.optional(v.pipe(v.string(), v.regex(/^[A-Z]{2}$/))),
    }),
  )
  .output(PreVerifiedPhoneNumbersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionBusinessIDClientWhatsappBusinessAccounts = os
  .route({
    method: 'GET',
    path: '/{Version}/{Business-ID}/client_whatsapp_business_accounts',
    tags: ['Client WhatsApp Business Accounts'],
    summary: 'Get Client WhatsApp Business Accounts',
    description:
      'Retrieve a list of WhatsApp Business Accounts that have been shared with the specified business.\n\n\n**Use Cases:**\n- Monitor shared WABA relationships and permissions\n- Verify WABA configuration and status information\n- Retrieve WABA details for business integrations\n- Manage multi-business WhatsApp messaging setups\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nWABA information can be cached for moderate periods, but status information may change\nfrequently. Implement appropriate cache invalidation strategies.\n',
    successDescription: 'Successfully retrieved client WhatsApp Business Accounts',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Business-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      fields: v.optional(v.string()),
      business_type: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['STANDARD', 'PREMIUM', 'ENTERPRISE'])),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
      find: v.optional(v.string()),
    }),
  )
  .output(ClientWhatsAppBusinessAccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionBusinessIDOnboardPartnersToMmLite = os
  .route({
    method: 'POST',
    path: '/{Version}/{Business-ID}/onboard_partners_to_mm_lite',
    tags: ['MM Lite Onboarding'],
    summary: 'Onboard Partners to MM Lite',
    description:
      'Send a request from the partner to onboard an end business to MM Lite.\nThis creates a business agreement request and sets OBO mobility intents\non eligible WhatsApp Business Accounts.\n\n\n**Business Flow:**\n1. Validates partner business and app permissions\n2. Checks end business eligibility for MM Lite\n3. Identifies eligible shared WABAs and OBO WABAs\n4. Sets mobility intents on eligible OBO WABAs (BSPs only)\n5. Creates business agreement request\n6. Returns request ID for tracking\n\n\n**BSP vs TP Behavior:**\n- BSPs (Business Solution Providers): Can create OBO WABAs and set mobility intents\n- TPs (Technology Partners): Can only create onboarding requests, no OBO WABA management\n\n\n**Rate Limiting:**\nSubject to business partner integrations use case throttling limits.\nUse appropriate retry logic with exponential backoff.\n\n\n**Idempotency:**\nIf a pending request already exists between the same partner and end business,\nthe existing request ID is returned instead of creating a duplicate.\n',
    successDescription: 'Successfully created MM Lite onboarding request',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Business-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      solution_id: v.optional(v.pipe(v.string(), v.regex(/^[0-9]+$/))),
    }),
  )
  .output(MMLiteOnboardingRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionBusinessIDOwnedWhatsappBusinessAccounts = os
  .route({
    method: 'GET',
    path: '/{Version}/{Business-ID}/owned_whatsapp_business_accounts',
    tags: ['Owned WhatsApp Business Accounts'],
    summary: 'Get Owned WhatsApp Business Accounts',
    description:
      'Retrieve WhatsApp Business Accounts owned by the specified business. This endpoint\nprovides comprehensive information about all WABAs owned by the business, including\naccount details, configuration, and status information.\n\n**Use Cases:**\n- Retrieve all WhatsApp Business Accounts owned by a business\n- Filter accounts by business type\n- Find specific accounts by ID\n- Monitor business portfolio of WhatsApp Business Accounts\n- Manage account access and permissions across multiple WABAs\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Caching:**\nAccount information can be cached for short periods, but status and configuration\nmay change frequently. Implement appropriate cache invalidation strategies.\n',
    successDescription: 'Successfully retrieved owned WhatsApp Business Accounts',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Business-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      business_type: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(WhatsAppBusinessTypeSchema),
        ),
      ),
      after: v.optional(v.string()),
      first: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      before: v.optional(v.string()),
      last: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      find: v.optional(v.pipe(v.string(), v.regex(/^[0-9]+$/))),
    }),
  )
  .output(WhatsAppBusinessAccountsConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionBusinessIDSharePreverifiedNumbers = os
  .route({
    method: 'POST',
    path: '/{Version}/{Business-ID}/share_preverified_numbers',
    tags: ['Pre-Verified Phone Number Sharing'],
    summary: 'Share Pre-Verified Phone Number with Another Business',
    description:
      'Share a pre-verified phone number with another business entity, granting specified\npermissions for collaborative WhatsApp Business messaging operations.\n\n\n**Use Cases:**\n- Enable partner businesses to use your pre-verified phone numbers for messaging\n- Share phone number resources between parent and subsidiary businesses\n- Facilitate multi-business WhatsApp integrations with shared phone number access\n- Establish temporary or permanent phone number sharing relationships\n\n\n**Business Logic:**\n- Only businesses with appropriate ownership or sharing rights can share phone numbers\n- Shared phone numbers maintain original ownership while granting usage permissions\n- Multiple businesses can have access to the same phone number with different permission levels\n- Sharing relationships can be time-limited with automatic expiration\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Validation:**\n- Pre-verified phone number must exist and be accessible to the requesting business\n- Target business must be a valid and accessible business entity\n- Requested permissions must be valid and within the scope of allowed sharing permissions\n- Sharing operation must comply with business relationship and access control policies\n',
    successDescription: 'Successfully shared pre-verified phone number with target business',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Business-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      preverified_id: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        v.description(
          'Unique identifier of the pre-verified phone number to be shared.\nMust be a valid phone number ID that the requesting business owns or has sharing rights to.\n',
        ),
        v.metadata({ examples: ['1234567890123456'] }),
      ),
      partner_business_id: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        v.description(
          'Business ID of the partner business that will receive access to the pre-verified phone number.\nMust be a valid business entity accessible to the requesting app.\n',
        ),
        v.metadata({ examples: ['9876543210987654'] }),
      ),
    }),
  )
  .output(PreVerifiedPhoneNumberShareResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionPhoneNumberIDBlockUsers = os
  .route({
    method: 'GET',
    path: '/{Version}/{Phone-Number-ID}/block_users',
    tags: ['Block Users'],
    summary: 'Get blocked users',
    description:
      '- Guide: [Block Users](https://developers.facebook.com/docs/business-messaging/whatsapp/block-users)\n    \n- Endpoint reference: [GET WhatsApp Buiness Phone Number > block_users](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account-to-number-current-status/block_users/#Reading)',
    successDescription: 'Get blocked users',
  })
  .input(v.object({ Version: v.string(), 'Phone-Number-ID': v.string() }))
  .output(GetBlockedUsersDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionPhoneNumberIDBlockUsers = os
  .route({
    method: 'POST',
    path: '/{Version}/{Phone-Number-ID}/block_users',
    tags: ['Block Users'],
    summary: 'Block user(s)',
    description:
      '- Guide: [Block Users](https://developers.facebook.com/docs/business-messaging/whatsapp/block-users)\n    \n- Endpoint reference: [POST WhatsApp Buiness Phone Number > block_users](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account-to-number-current-status/block_users/#Creating)',
    successDescription: 'Block user(s)',
  })
  .input(
    v.object({
      Version: v.string(),
      'Phone-Number-ID': v.string(),
      block_users: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({ user: v.pipe(v.string(), v.metadata({ examples: ['+16505551234'] })) }),
            ),
          ),
          v.metadata({ examples: [[{ user: '+16505551234' }]] }),
        ),
      ),
      messaging_product: v.optional(v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] }))),
    }),
  )
  .output(BlockUsersDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVersionPhoneNumberIDBlockUsers = os
  .route({
    method: 'DELETE',
    path: '/{Version}/{Phone-Number-ID}/block_users',
    tags: ['Block Users'],
    summary: 'Unblock user(s)',
    description:
      '- Guide: [Block Users](https://developers.facebook.com/docs/business-messaging/whatsapp/block-users)\n    \n- Endpoint reference: [DELETE WhatsApp Buiness Phone Number > block_users](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account-to-number-current-status/block_users/#Deleting)',
    successDescription: 'Unblock user(s)',
  })
  .input(
    v.object({
      Version: v.string(),
      'Phone-Number-ID': v.string(),
      block_users: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({ user: v.pipe(v.string(), v.metadata({ examples: ['+16505551234'] })) }),
            ),
          ),
          v.metadata({ examples: [[{ user: '+16505551234' }]] }),
        ),
      ),
      messaging_product: v.optional(v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] }))),
    }),
  )
  .output(UnblockUsersDataSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionPhoneNumberIDCallPermissions = os
  .route({
    method: 'GET',
    path: '/{Version}/{Phone-Number-ID}/call_permissions',
    tags: ['Call Permissions'],
    summary: 'Check Call Permissions',
    description:
      'Check whether you have permission to call a WhatsApp user and what actions are available. This endpoint returns the current permission status for calling a specific user, along with available actions and their limits.\n\n**Permission Status:**\n- `granted`: You have active permission to call this user - `pending`: A permission request has been sent but not yet approved - `denied`: The user has denied call permissions - `expired`: Previous permission has expired\n\n**Available Actions:**\n- `start_call`: Initiate a new call to this user - `send_call_permission_request`: Send a permission request to this user\n\n**Error Handling:**\nThis endpoint may return various error codes including rate limiting errors if too many permission checks are made within a short period.\n',
    successDescription: 'Call Permissions Check Success',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.metadata({ examples: ['v21.0'] })),
      'Phone-Number-ID': v.pipe(v.string(), v.metadata({ examples: ['102290129340398'] })),
      user_wa_id: v.pipe(v.string(), v.metadata({ examples: ['14085551234'] })),
    }),
  )
  .output(CallPermissionCheckResponsePayloadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionPhoneNumberIDCalls = os
  .route({
    method: 'POST',
    path: '/{Version}/{Phone-Number-ID}/calls',
    tags: ['Calls'],
    summary: 'Manage Calls',
    description:
      'Use this endpoint to initiate, accept, reject, or terminate WhatsApp calls.\n\n**For initiating or managing a call:**\nSend a POST request with the appropriate action (connect, pre_accept, accept, reject, terminate).\n\n**For terminating a call:**\nSend a POST request with action "terminate" and the call_id.\n\n**Note:** Response with error code 138006 indicates a lack of a call request permission for this business number from the WhatsApp user.\n',
    successDescription: 'Call Management Success',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.metadata({ examples: ['v21.0'] })),
      'Phone-Number-ID': v.pipe(v.string(), v.metadata({ examples: ['102290129340398'] })),
    }),
  )
  .output(v.union([CallResponsePayloadSchema, CallTerminateResponsePayloadSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionPhoneNumberIDGroups = os
  .route({
    method: 'GET',
    path: '/{Version}/{Phone-Number-ID}/groups',
    summary: 'Get Active Groups',
    description: 'Retrieve a list of active groups for a given business phone number',
    successDescription: 'List of active groups',
  })
  .input(
    v.object({
      Version: v.string(),
      'Phone-Number-ID': v.string(),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1024 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(1024),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.partial(
          v.object({
            groups: v.array(
              v.partial(
                v.object({
                  id: v.pipe(v.string(), v.description('Group ID')),
                  subject: v.pipe(v.string(), v.description('Group subject')),
                  created_at: v.pipe(v.string(), v.description('Group creation timestamp')),
                }),
              ),
            ),
          }),
        ),
        paging: PagingInfoSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionPhoneNumberIDGroups = os
  .route({
    method: 'POST',
    path: '/{Version}/{Phone-Number-ID}/groups',
    summary: 'Create Group',
    description: 'Create a new group and get an invite link',
    successDescription: 'Group creation request submitted successfully',
  })
  .input(
    v.object({
      Version: v.string(),
      'Phone-Number-ID': v.string(),
      messaging_product: v.pipe(v.literal('whatsapp'), v.description('Messaging product')),
      subject: v.pipe(
        v.pipe(v.string(), v.maxCodePoints(128)),
        v.description('Group subject. Maximum 128 characters. Whitespace is trimmed.'),
        v.metadata({ examples: ['New Purchase Inquiry'] }),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.description('Group description. Maximum 2048 characters.'),
          v.metadata({
            examples: [
              'Jim, an existing client, would like to learn about new car purchase options for current year models.',
            ],
          }),
        ),
      ),
      join_approval_mode: v.optional(
        v.pipe(
          v.optional(v.picklist(['approval_required', 'auto_approve']), 'auto_approve'),
          v.description(
            'Indicates if WhatsApp users who click the invitation link can join the group with or without being approved first.\n- approval_required: WhatsApp users must be approved via join request before they can access the group\n- auto_approve: WhatsApp users can join the group without approval\n',
          ),
        ),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        messaging_product: v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] })),
        request_id: v.pipe(
          v.string(),
          v.description('Group creation request ID'),
          v.metadata({ examples: ['106540352242922'] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionPhoneNumberIDMarketingMessages = os
  .route({
    method: 'POST',
    path: '/{Version}/{Phone-Number-ID}/marketing_messages',
    tags: ['Marketing Messages'],
    summary: 'Send Marketing Template Message',
    description:
      'Send marketing template messages using pre-approved templates. Supports optional product policy controls and message activity sharing settings.',
    successDescription: 'Marketing message sent successfully',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.metadata({ examples: ['v20.0'] })),
      'Phone-Number-ID': v.pipe(v.string(), v.metadata({ examples: ['102290129340398'] })),
      messaging_product: v.pipe(
        v.literal('whatsapp'),
        v.description('Messaging service used. Must be "whatsapp"'),
        v.metadata({ examples: ['whatsapp'] }),
      ),
      recipient_type: v.pipe(
        v.literal('individual'),
        v.description('Type of recipient. Must be "individual"'),
        v.metadata({ examples: ['individual'] }),
      ),
      to: v.pipe(
        v.string(),
        v.description('WhatsApp ID or phone number of the message recipient'),
        v.metadata({ examples: ['16315552222'] }),
      ),
      type: v.pipe(
        v.literal('template'),
        v.description('Type of message. Must be "template" for marketing messages'),
      ),
      template: TemplateObjectSchema,
      product_policy: v.optional(
        v.pipe(
          v.picklist(['CLOUD_API_FALLBACK', 'STRICT']),
          v.description('Optional product policy setting'),
          v.metadata({ examples: ['CLOUD_API_FALLBACK'] }),
        ),
      ),
      message_activity_sharing: v.optional(
        v.pipe(
          v.boolean(),
          v.description('Optional flag to control message activity sharing'),
          v.metadata({ examples: [true] }),
        ),
      ),
    }),
  )
  .output(MarketingMessageResponsePayloadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionPhoneNumberIDMedia = os
  .route({
    method: 'POST',
    path: '/{Version}/{Phone-Number-ID}/media',
    tags: ['Media'],
    summary: 'Upload Image',
    description:
      'This request uploads an image as .jpeg. The parameters are specified as **form-data** in the request **body**.',
    successDescription:
      'Upload Image JSON / Upload Sticker File (form-data) / Upload Sticker File JSON / Upload Audio (form-data) / Upload Audio JSON',
  })
  .input(
    v.object({
      Version: v.string(),
      'Phone-Number-ID': v.string(),
      file: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['@/local/path/file.ogg;type=ogg'] })),
      ),
      messaging_product: v.optional(v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] }))),
    }),
  )
  .output(
    v.partial(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['4490709327384033'] })) })),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionPhoneNumberIDMessages = os
  .route({
    method: 'POST',
    path: '/{Version}/{Phone-Number-ID}/messages',
    tags: ['Messages'],
    summary: 'Send Message.',
    description: 'Send Message.',
    successDescription:
      'Send Test Message / Send Text Message / Send Reply to Text Message / Send Reply with Reaction Message / Send Image Message by ID / Send Reply to Image Message by ID / Send Image Message by URL / Send Reply to Image Message by URL / Send Audio Message by ID / Send Reply to Audio Message by ID / Send Audio Message By URL / Send Reply to Audio Message by URL / Send Document Message by ID / Send Reply to Document Message by ID / Send Document Message by URL / Send Reply to Document Message by URL / Send Sticker Message By ID / Send Reply to Sticker Message by ID / Send Sticker Message By URL / Send Reply to Sticker Message by URL / Send Video Message By ID / Send Reply to Video Message by ID / Send Video Message By URL / Send Reply to Video Message by URL / Send Contact Message / Send Reply to Contact Message / Send Location Messages / Send Reply to Location Message / Send Message Template Text / Send Message Template Media / Send Interactive Message Template / Send List Message / Send Reply to List Message / Send Reply Button / Send Single Product Message / Example response / Example response / Send Draft Flow by Name / Send Draft Flow by ID / Send Published Flow by Name / Send Published Flow by ID / Send Flow Template Message / Send typing indicator and read receipt / Send Sample Text message / Send Sample Shipping Confirmation Template / Send Sample Issue Resolution Template',
  })
  .input(v.object({ Version: v.string(), 'Phone-Number-ID': v.string() }))
  .output(MessageResponsePayloadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionPhoneNumberIDMessageQrdls = os
  .route({
    method: 'GET',
    path: '/{Version}/{Phone-Number-ID}/message_qrdls',
    tags: ['QR Code Collection'],
    summary: 'List All Message QR Codes',
    description:
      'Retrieve all message QR codes for a phone number, sorted by creation time (newest first).\nSupports field selection, filtering by code, cursor-based pagination, and QR image generation.\n',
    successDescription: 'Successfully retrieved the list of message QR codes',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      fields: v.optional(v.string()),
      code: v.optional(v.pipe(v.string(), v.regex(/^[A-Z2-7]{14}$/), v.codePoints(14))),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 25 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(25),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
    }),
  )
  .output(QrCodeListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionPhoneNumberIDMessageQrdls = os
  .route({
    method: 'POST',
    path: '/{Version}/{Phone-Number-ID}/message_qrdls',
    tags: ['QR Code Collection'],
    summary: 'Create or Update Message QR Code',
    description:
      'Create a new QR code (without code parameter) or update existing QR code (with code parameter).\nSupports optional QR image generation in PNG or SVG format.\n',
    successDescription: 'Successfully created or updated the message QR code',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
    }),
  )
  .output(QrCodeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionPhoneNumberIDMessageQrdlsQRCodeID = os
  .route({
    method: 'GET',
    path: '/{Version}/{Phone-Number-ID}/message_qrdls/{QR-Code-ID}',
    tags: ['Individual QR Code'],
    summary: 'Get Individual Message QR Code',
    description:
      'Retrieve details for a specific QR code by its unique identifier.\nSupports field selection and QR image generation. Response returns QR code in data array for consistency.\n',
    successDescription: 'Successfully retrieved the message QR code details',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      'QR-Code-ID': v.pipe(v.string(), v.regex(/^[A-Z2-7]{14}$/), v.codePoints(14)),
      fields: v.optional(v.string()),
    }),
  )
  .output(QrCodeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVersionPhoneNumberIDMessageQrdlsQRCodeID = os
  .route({
    method: 'DELETE',
    path: '/{Version}/{Phone-Number-ID}/message_qrdls/{QR-Code-ID}',
    tags: ['Individual QR Code'],
    summary: 'Delete Individual Message QR Code',
    description:
      'Permanently delete a specific QR code. Once deleted, the QR code and deep link become invalid.\nDeletion cannot be undone and affects any existing marketing materials using the QR code.\n',
    successDescription: 'Successfully deleted the message QR code',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      'QR-Code-ID': v.pipe(v.string(), v.regex(/^[A-Z2-7]{14}$/), v.codePoints(14)),
    }),
  )
  .output(DeleteQrCodeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionPhoneNumberIDMessagesEncrypted = os
  .route({
    method: 'POST',
    path: '/{Version}/{Phone-Number-ID}/messages_encrypted',
    tags: ['Encrypted Messages'],
    summary: 'Send Encrypted Message',
    description:
      'Send encrypted messages using JWE (JSON Web Encryption) format. This endpoint provides an additional layer of security on top of existing standard TLS/SSL by accepting pre-encrypted message payloads and returning encrypted responses.\n\n**Important Notes:**\n- Only successful responses will be encrypted\n- Error responses will be returned unencrypted if the underlying JSON is incorrectly formatted\n- Payload encryption must be enabled for the phone number using the `POST /<Phone-Number-ID>/settings` endpoint\n- The encrypted payload must follow the same structure as the original `/messages` endpoint\n\n**Prerequisites:**\n- User Access Token with `whatsapp_business_messaging` permission\n- Valid `Phone-Number-ID` for your registered WhatsApp Business account\n- Payload encryption enabled for the phone number\n- Properly formatted JWE token containing encrypted message payload using supported algorithms\n\n**Supported Algorithms:**\n- **Content Encryption:** A128GCM, A256GCM...',
    successDescription: 'Encrypted message sent successfully',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.metadata({ examples: ['v22.0'] })),
      'Phone-Number-ID': v.pipe(v.string(), v.metadata({ examples: ['1234567890123456'] })),
      messaging_product: v.pipe(
        v.literal('whatsapp'),
        v.description('Messaging service used for the request. Use whatsapp.'),
        v.metadata({ examples: ['whatsapp'] }),
      ),
      encrypted_contents: v.pipe(
        v.string(),
        v.description(
          'JWE payload with encrypted messages structure. This should be a valid JWE token containing the encrypted message payload.',
        ),
        v.metadata({ examples: ['eyJhbGciOiJSU0EtT0FFUCIsImVuYyI6IkExMjhDQkMtSFMyNTYifQ...'] }),
      ),
    }),
  )
  .output(EncryptedMessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionPhoneNumberIDOfficialBusinessAccount = os
  .route({
    method: 'GET',
    path: '/{Version}/{Phone-Number-ID}/official_business_account',
    tags: ['Official Business Account'],
    summary: 'Get Official Business Account Status',
    description:
      'Retrieve the Official Business Account (OBA) status and related information for a WhatsApp Business Account phone number.\n\n**Use Cases:**\n- Check current OBA verification status\n- Monitor OBA application progress\n- Retrieve status messages for business account verification\n- Validate business credibility status\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Caching:**\nOBA status information can be cached for moderate periods, but status may change\nduring verification processes. Implement appropriate cache invalidation strategies.\n',
    successDescription: 'Successfully retrieved Official Business Account status',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      fields: v.optional(v.string()),
    }),
  )
  .output(OfficialBusinessAccountStatusSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionPhoneNumberIDOfficialBusinessAccount = os
  .route({
    method: 'POST',
    path: '/{Version}/{Phone-Number-ID}/official_business_account',
    tags: ['Official Business Account'],
    summary: 'Update Official Business Account Status',
    description:
      'Update or modify the Official Business Account (OBA) status for a WhatsApp Business Account phone number.\nThis endpoint allows businesses to submit new applications, withdraw existing applications, or resubmit\nafter addressing rejection reasons.\n\n**Use Cases:**\n- Submit initial Official Business Account application\n- Withdraw pending OBA application\n- Resubmit OBA application after addressing rejection feedback\n- Update application data for pending applications\n\n**Application Data Requirements:**\nWhen submitting or resubmitting an OBA application, certain business information may be required\ndepending on the current status and previous submissions.\n\n**Rate Limiting:**\nStandard Graph API rate limits apply with additional restrictions on application submissions\nto prevent abuse. Use appropriate retry logic with exponential backoff.\n\n**Status Transitions:**\n- Applications can only be submitted when no active application exists\n- Withdrawals are only allowed for pending applications\n- Resubmissions are only allowed after rejection\n',
    successDescription: 'Successfully updated Official Business Account status',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      business_website_url: v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Official business website URL'),
        v.metadata({ examples: ['https://www.meta.com'] }),
      ),
      primary_country_of_operation: v.pipe(
        v.string(),
        v.description('Primary country where the business operates'),
        v.metadata({ examples: ['US'] }),
      ),
      primary_language: v.optional(
        v.pipe(
          v.string(),
          v.description('Primary language used by the business'),
          v.metadata({ examples: ['en_US'] }),
        ),
      ),
      parent_business_or_brand: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Parent business or brand name'),
          v.metadata({ examples: ['Acme Corporation Ltd'] }),
        ),
      ),
      supporting_links: v.optional(
        v.pipe(
          v.pipe(v.array(v.pipe(v.string(), v.url())), v.minLength(5), v.maxLength(10)),
          v.description(
            'Supporting links that demonstrate business notability (minimum 5, maximum 10)',
          ),
          v.metadata({
            examples: [
              [
                'https://www.example.com/press1',
                'https://www.example.com/press2',
                'https://www.example.com/press3',
                'https://www.example.com/press4',
                'https://www.example.com/press5',
              ],
            ],
          }),
        ),
      ),
      additional_supporting_information: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1000)),
          v.description(
            'Additional information to support the Official Business Account application',
          ),
          v.metadata({ examples: ['Leading provider of innovative business solutions'] }),
        ),
      ),
    }),
  )
  .output(OfficialBusinessAccountUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionPhoneNumberID = os
  .route({
    method: 'GET',
    path: '/{Version}/{Phone-Number-ID}',
    tags: ['Phone Numbers'],
    summary: 'Retrieve WhatsApp Business Phone Number Information',
    description:
      "Retrieve comprehensive information about a WhatsApp Business phone number using its unique ID (CSID).\nThis endpoint provides phone number status, verification details, quality metrics, and configuration information.\n\n**Core Information Returned:**\n- Phone number ID and display format\n- Verification status and verified business name\n- Quality rating based on message delivery performance\n- Code verification status for two-step verification\n- Display name certification status (when requested)\n\n**Quality Rating System:**\nThe quality rating reflects how recipients have been receiving messages from this phone number:\n- **GREEN**: High quality - messages are being delivered and engaged with well\n- **YELLOW**: Medium quality - some delivery or engagement issues detected\n- **RED**: Low quality - significant delivery or engagement problems\n- **NA**: Quality rating not yet determined (new phone numbers)\n\n**Display Name Status:**\nWhen requesting the `name_status` field, you'll receive the current verification status:\n- **APPROVED**: Business display name has been verified and is ready to use\n- **AVAILABLE_WITHOUT_REVIEW**: Display name is ready to use without additional review\n- **DECLINED**: Business display name verification was rejected\n- **EXPIRED**: Display name approval has expired\n- **PENDING_REVIEW**: Display name verification request is under review\n- **NONE**: No display name verification request exists\n\n**Code Verification Status:**\nIndicates the two-step verification status:\n- **VERIFIED**: Phone number has completed two-step verification\n- **UNVERIFIED**: Two-step verification is pending or incomplete\n\n**Use Cases:**\n- Monitor phone number quality and delivery performance\n- Check verification and display name status\n- Validate phone number configuration before sending messages\n- Retrieve display information for business profiles\n- Audit phone number compliance and status\n\nFor more information on quality ratings, see [WhatsApp Business Account Message Quality Rating](https://www.facebook.com/business/help/896873687365001).\n",
    successDescription:
      'Successfully retrieved phone number information. The response includes core phone number details\nand any additional fields requested via the `fields` parameter.\n',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      fields: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['name_status,code_verification_status'] })),
      ),
    }),
  )
  .output(PhoneNumberInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionPhoneNumberID = os
  .route({
    method: 'POST',
    path: '/{Version}/{Phone-Number-ID}',
    tags: ['Phone Numbers'],
    summary: 'Update WhatsApp Business Account Phone Number Status and Configuration',
    description:
      'Update the status and configuration of a WhatsApp Business Account phone number.\nThis endpoint supports comprehensive phone number management including status updates,\nwebhook configuration, security settings, and business profile management.\n\n**Supported Operations:**\n- Update connection status between WhatsApp Business Account and phone number\n- Configure webhook endpoints for message delivery notifications\n- Set up two-step verification and security notifications\n- Update display names for name verification\n- Configure search visibility and privacy settings\n- Set username for the WhatsApp Business Account\n- Override webhook callback URIs for message notifications\n\n**Business Logic Requirements:**\n- App must be linked to the WhatsApp Business Account\n- Webhook subscription must exist before configuring callback URI overrides\n- Callback URI verification is performed for external URLs\n- Internal URLs are allowed for development environments\n\n**Rate Limiting:**\nWhatsApp use case throttling applies. Use appropriate retry logic with exponential backoff.\n\n**Security Validations:**\n- App-to-WABA linking validation enforced\n- Webhook callback URI verification required for external URLs\n- Business integration system user checks for AI bot onboarding\n- Capability checks for first-party app access\n',
    successDescription: 'Operation completed successfully',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      connection_status: v.optional(WhatsAppBusinessAccountToNumberStatusSchema),
      webhook_url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.description('Webhook URL for receiving message notifications'),
          v.metadata({ examples: ['https://your-domain.com/webhook'] }),
        ),
      ),
      whatsapp_business_api_data: v.optional(WhatsAppBusinessApiDataSchema),
      pin: v.optional(
        v.pipe(
          v.string(),
          v.description('Two-step verification PIN (can be empty string)'),
          v.metadata({ examples: ['123456'] }),
        ),
      ),
      search_visibility: v.optional(WAAPIBusinessGlobalSearchStateStatusSchema),
      webhook_configuration: v.optional(WebhookConfigurationSchema),
      new_display_name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(75)),
          v.description('New display name for name verification request'),
          v.metadata({ examples: ['My Business Name'] }),
        ),
      ),
      username: v.optional(
        v.pipe(
          v.string(),
          v.description('Username for the WhatsApp Business Account'),
          v.metadata({ examples: ['mybusiness'] }),
        ),
      ),
    }),
  )
  .output(v.union([MessageResponseSchema, SuccessResponseSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionPhoneNumberIDDeregister = os
  .route({
    method: 'POST',
    path: '/{Version}/{Phone-Number-ID}/deregister',
    tags: ['Phone Number Management'],
    summary: 'Deregister WhatsApp Business Phone Number',
    description:
      'Deregister a WhatsApp Business phone number from the Facebook Hosted System.\nThis operation removes the phone number from the WhatsApp Business Platform\nand makes it available for re-registration if needed.\n\n\n**Important Notes:**\n- Phone number must be currently linked in Facebook Hosted System\n- Phone number must be registered on the WhatsApp Business Platform\n- Cannot deregister phone numbers associated with SMB accounts\n- Rate limiting is enforced to prevent abuse\n- Deregistration triggers activity logging for audit purposes\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply with additional restrictions for registration\noperations. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nDeregistration status changes are immediate and should not be cached.\n',
    successDescription: 'Successfully deregistered the phone number',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
    }),
  )
  .output(DeregisterResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionPhoneNumberIDMessageHistory = os
  .route({
    method: 'GET',
    path: '/{Version}/{Phone-Number-ID}/message_history',
    tags: ['Message History'],
    summary: 'Get WhatsApp Business Account Message History',
    description:
      'Retrieve paginated message history for a WhatsApp Business Account phone number,\nincluding delivery status events, timestamps, and webhook update information.\n\n\n**Use Cases:**\n- Track message delivery status and events\n- Monitor webhook delivery and update states\n- Retrieve historical message delivery information\n- Debug message delivery issues and webhook failures\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nMessage history data can be cached for moderate periods, but delivery status events\nmay change frequently. Implement appropriate cache invalidation strategies.\n\n\n**Pagination:**\nThis endpoint supports cursor-based pagination. Use the `after` and `before` cursors\nfrom the response to navigate through results.\n',
    successDescription: 'Successfully retrieved WhatsApp Business Account message history',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      message_id: v.optional(v.string()),
      fields: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
    }),
  )
  .output(MessageHistoryResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionPhoneNumberIDRegister = os
  .route({
    method: 'POST',
    path: '/{Version}/{Phone-Number-ID}/register',
    tags: ['Phone Number Registration'],
    summary: 'Register WhatsApp Business Phone Number',
    description:
      'Register a WhatsApp Business phone number for messaging capabilities and enable\ntwo-step verification. This is a required step before sending messages through\nthe WhatsApp Business Cloud API.\n\n\n**Registration Process:**\n1. Phone number must be in UNVERIFIED status\n2. Provide a 6-digit PIN for two-step verification\n3. Optionally provide backup data for account migration\n4. Registration activates messaging capabilities\n\n\n**Migration Support:**\nFor migrating from on-premises WhatsApp Business API, include backup data\nwith password and encrypted account information.\n\n\n**Rate Limiting:**\nRegistration attempts are rate-limited to prevent abuse. Standard Graph API\nrate limits apply with additional restrictions for registration endpoints.\n\n\n**Security Requirements:**\n- Two-step verification is mandatory for all registered numbers\n- PIN must be securely stored and managed by the business\n- Registration enables webhook delivery and message sending capabilities\n',
    successDescription: 'Successfully registered WhatsApp Business phone number',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      messaging_product: v.pipe(
        v.literal('whatsapp'),
        v.description("Must be 'whatsapp' to indicate WhatsApp Business messaging product"),
        v.metadata({ examples: ['whatsapp'] }),
      ),
      pin: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{6}$/), v.codePoints(6)),
        v.description('6-digit PIN for two-step verification setup'),
        v.metadata({ examples: ['123456'] }),
      ),
      backup: v.optional(WhatsAppBusinessAccountBackupSchema),
      data_localization_region: v.optional(WhatsAppDataLocalizationRegionSchema),
      meta_store_retention_minutes: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(60), v.maxValue(60)),
          v.description('Message retention period in minutes (deprecated in v21+)'),
          v.metadata({ examples: [60] }),
        ),
      ),
    }),
  )
  .output(WhatsAppBusinessPhoneNumberRegistrationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionPhoneNumberIDRequestCode = os
  .route({
    method: 'POST',
    path: '/{Version}/{Phone-Number-ID}/request_code',
    tags: ['Phone Number Verification'],
    summary: 'Request Phone Number Verification Code',
    description:
      'Request a verification code for a WhatsApp Business phone number via SMS or voice call.\nThis is the first step in the phone number verification process.\n\n\n**Use Cases:**\n- Initial verification of newly added phone numbers\n- Re-verification when phone number status requires it\n- Switching between SMS and voice verification methods\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Additional rate limiting may be enforced\nfor verification code requests to prevent abuse.\n\n**Security:**\nVerification codes are sent only to the registered phone number and expire\nafter a short time period. Multiple failed attempts may result in temporary blocking.\n',
    successDescription: 'Successfully requested verification code',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      code_method: v.pipe(
        v.picklist(['SMS', 'VOICE']),
        v.description('Method for receiving the verification code'),
        v.metadata({ examples: ['SMS'] }),
      ),
      language: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]{2}_[A-Z]{2}$/), v.codePoints(5)),
        v.description('Language locale for the verification message'),
        v.metadata({ examples: ['en_US'] }),
      ),
    }),
  )
  .output(RequestCodeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionPhoneNumberIDSettings = os
  .route({
    method: 'GET',
    path: '/{Version}/{Phone-Number-ID}/settings',
    tags: ['Settings'],
    summary: 'Get phone number settings',
    description:
      'Retrieve current settings for a WhatsApp Business phone number.\nReturns calling settings, payload encryption settings, and data\nstorage configurations.\n',
    successDescription: 'Current phone number settings retrieved successfully',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.metadata({ examples: ['v22.0'] })),
      'Phone-Number-ID': v.pipe(v.string(), v.metadata({ examples: ['123456789012345'] })),
      include_sip_credentials: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
    }),
  )
  .output(PhoneNumberSettingsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionPhoneNumberIDSettings = os
  .route({
    method: 'POST',
    path: '/{Version}/{Phone-Number-ID}/settings',
    tags: ['Settings'],
    summary: 'Update phone number settings',
    description:
      'Update various settings for a WhatsApp Business phone number.\nYou can configure calling settings, user identity change settings,\npayload encryption, and data storage configurations.\nOnly one feature setting can be specified per request.\n',
    successDescription: 'Settings updated successfully',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.metadata({ examples: ['v22.0'] })),
      'Phone-Number-ID': v.pipe(v.string(), v.metadata({ examples: ['123456789012345'] })),
    }),
  )
  .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionPhoneNumberIDVerifyCode = os
  .route({
    method: 'POST',
    path: '/{Version}/{Phone-Number-ID}/verify_code',
    tags: ['Phone Number Verification'],
    summary: 'Verify Phone Number Verification Code',
    description:
      'Verify a phone number verification code for a WhatsApp Business Account phone number.\nThis endpoint is used to complete the phone number verification process by submitting\nthe verification code received via SMS or voice call.\n\n\n**Use Cases:**\n- Complete phone number verification during initial setup\n- Verify phone number ownership for messaging capabilities\n- Finalize phone number registration process\n- Complete phone number migration verification\n\n\n**Rate Limiting:**\nVerification attempts are rate-limited to prevent abuse. Failed attempts may result\nin temporary blocking. Use appropriate retry logic with exponential backoff.\n\n\n**Security:**\nVerification codes are time-limited (typically 10 minutes) and single-use.\nMultiple failed attempts may trigger additional security measures.\n',
    successDescription: 'Successfully verified the phone number verification code',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      code: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{6}$/)),
        v.description('6-digit verification code received via SMS or voice'),
        v.metadata({ examples: ['123456'] }),
      ),
    }),
  )
  .output(VerifyCodeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionPhoneNumberIDWhatsappBusinessEncryption = os
  .route({
    method: 'GET',
    path: '/{Version}/{Phone-Number-ID}/whatsapp_business_encryption',
    tags: ['Flows', 'Setup Endpoint Encryption', 'Business Encryption'],
    summary: 'Get Business Encryption Public Key',
    description:
      'Retrieve the current business public key and its signature verification status.\n\nThis endpoint returns the public key that is currently configured for encrypting\nmessage payloads and indicates whether the stored signature is valid or has a mismatch.\n\n**Use Cases:**\n- Verify current encryption configuration\n- Check public key signature validation status\n- Retrieve public key for client-side encryption setup\n- Monitor encryption key status for security compliance\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Caching:**\nPublic key information can be cached for moderate periods, but signature status\nmay change and should be checked regularly for security validation.\n',
    successDescription: 'Successfully retrieved business encryption public key information',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      fields: v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ data: v.array(WhatsAppBusinessEncryptionInfoSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionPhoneNumberIDWhatsappBusinessEncryption = os
  .route({
    method: 'POST',
    path: '/{Version}/{Phone-Number-ID}/whatsapp_business_encryption',
    tags: ['Business Encryption'],
    summary: 'Set Business Encryption Public Key',
    description:
      "Upload and configure a business public key for message payload encryption.\n\nThis endpoint accepts a business public key in PEM format, validates it,\nand stores it with a cryptographic signature for future use in encrypting\nmessage payloads and data channel requests.\n\n**Use Cases:**\n- Initial setup of encryption for WhatsApp Business messaging\n- Update existing public key for key rotation\n- Enable secure payload encryption for sensitive business communications\n- Configure encryption keys for compliance requirements\n\n**Key Requirements:**\n- Must be a valid RSA public key in PEM format\n- Key must meet Meta's security standards for encryption\n- Only one active public key per phone number at a time\n- Previous keys are replaced when new ones are uploaded\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Key uploads may have additional\nsecurity-related rate limiting to prevent abuse.\n",
    successDescription: 'Successfully uploaded and configured business encryption public key',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
    }),
  )
  .output(WhatsAppBusinessEncryptionUploadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionPhoneNumberIDWhatsappBusinessProfile = os
  .route({
    method: 'GET',
    path: '/{Version}/{Phone-Number-ID}/whatsapp_business_profile',
    tags: ['WhatsApp Business Profile'],
    summary: 'Get WhatsApp Business Profile',
    description:
      'Retrieve comprehensive information about a WhatsApp Business Profile, including\nbusiness details, contact information, and profile settings.\n\n\n**Use Cases:**\n- Retrieve current business profile information\n- Check business contact details and settings\n- Verify business vertical and website information\n- Get profile picture URL and about section\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nBusiness profile information can be cached for moderate periods, but should be\nrefreshed periodically to ensure accuracy.\n',
    successDescription: 'Successfully retrieved WhatsApp Business Profile information',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      fields: v.optional(v.string()),
    }),
  )
  .output(WhatsAppBusinessProfileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionPhoneNumberIDWhatsappBusinessProfile = os
  .route({
    method: 'POST',
    path: '/{Version}/{Phone-Number-ID}/whatsapp_business_profile',
    tags: ['WhatsApp Business Profile'],
    summary: 'Update WhatsApp Business Profile',
    description:
      'Update WhatsApp Business Profile information including business details,\ncontact information, and profile settings.\n\n\n**Use Cases:**\n- Update business description and contact information\n- Modify business address and website information\n- Change business vertical classification\n- Update profile picture using Resumable Upload API\n- Update profile picture and about section\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Profile Picture Updates:**\nTo update the profile picture, first use the Resumable Upload API to obtain a\nprofile_picture_handle, then include it in the request.\n',
    successDescription: 'Successfully updated WhatsApp Business Profile',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      messaging_product: v.pipe(
        v.literal('whatsapp'),
        v.description('The messaging service used for the request'),
        v.metadata({ examples: ['whatsapp'] }),
      ),
      about: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(139)),
          v.description("The text to display in business profile's About section"),
          v.metadata({ examples: ['Welcome to our business! We provide excellent service.'] }),
        ),
      ),
      address: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The address of the business'),
          v.metadata({ examples: ['123 Business Street, City, State 12345'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('Description of the business'),
          v.metadata({ examples: ['We are a leading provider of quality products and services.'] }),
        ),
      ),
      email: v.optional(
        v.pipe(
          v.pipe(v.string(), v.email(), v.maxCodePoints(128)),
          v.description('The contact email address of the business'),
          v.metadata({ examples: ['contact@business.com'] }),
        ),
      ),
      profile_picture_handle: v.optional(
        v.pipe(
          v.string(),
          v.description('The handle of the profile picture generated from Resumable Upload API'),
          v.metadata({
            examples: [
              '4:VGVzdC5wbmc=:aW1hZ2UvanBlZw==:ARat4Mt-L09JON3f30SmDkdyPSuyBkDDYiB4TFXuXISjdgHoNp2b7j882_9Jzr2tPrdKxi92UygyVzTivJiOvmebMpZ6MIjTik3gTyI3ZCQAgQ:e:1659995302:2022308451254161:636685196:ARZf1ftR5N6-qSLtklU',
            ],
          }),
        ),
      ),
      websites: v.optional(
        v.pipe(
          v.pipe(v.array(v.pipe(v.string(), v.url(), v.maxCodePoints(256))), v.maxLength(2)),
          v.description('URLs associated with the business'),
          v.metadata({
            examples: [['https://www.business.com', 'https://www.facebook.com/business']],
          }),
        ),
      ),
      vertical: v.optional(WhatsAppBusinessVerticalSchema),
    }),
  )
  .output(WhatsAppBusinessProfileUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionPhoneNumberIDWhatsappCommerceSettings = os
  .route({
    method: 'GET',
    path: '/{Version}/{Phone-Number-ID}/whatsapp_commerce_settings',
    tags: ['Commerce Settings'],
    summary: 'Get commerce settings',
    description:
      '- Guide: [Sell Products & Services](https://developers.facebook.com/docs/business-messaging/whatsapp/catalogs/sell-products-and-services) (Cloud API)\n- Guide: [Sell Products & Services](https://developers.facebook.com/docs/whatsapp/on-premises/guides/commerce-guides) (On-Premises API)\n- Endpoint reference: [WhatsApp Business Phone Number > WhatsApp Commerce Settings](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account-to-number-current-status/whatsapp_commerce_settings)',
    successDescription: 'Example response',
  })
  .input(v.object({ Version: v.string(), 'Phone-Number-ID': v.string() }))
  .output(
    v.partial(
      v.object({
        data: v.pipe(
          v.array(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.metadata({ examples: ['527759822865714'] })),
                is_cart_enabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                is_catalog_visible: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              }),
            ),
          ),
          v.metadata({
            examples: [
              [{ id: '527759822865714', is_cart_enabled: true, is_catalog_visible: true }],
            ],
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionPhoneNumberIDWhatsappCommerceSettings = os
  .route({
    method: 'POST',
    path: '/{Version}/{Phone-Number-ID}/whatsapp_commerce_settings',
    tags: ['Commerce Settings'],
    summary: 'Set or update commerce settings',
    description:
      '- Guide: [Sell Products & Services](https://developers.facebook.com/docs/business-messaging/whatsapp/catalogs/sell-products-and-services) (Cloud API)\n- Guide: [Sell Products & Services](https://developers.facebook.com/docs/whatsapp/on-premises/guides/commerce-guides) (On-Premises API)\n- Endpoint reference: [WhatsApp Business Phone Number > WhatsApp Commerce Settings](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account-to-number-current-status/whatsapp_commerce_settings)',
    successDescription: 'Example response',
  })
  .input(
    v.object({
      Version: v.string(),
      'Phone-Number-ID': v.string(),
      is_cart_enabled: v.optional(v.pipe(v.string(), v.metadata({ examples: ['true'] }))),
      is_catalog_visible: v.optional(v.pipe(v.string(), v.metadata({ examples: ['true'] }))),
    }),
  )
  .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionPhoneNumberIDBusinessComplianceInfo = os
  .route({
    method: 'GET',
    path: '/{Version}/{Phone-Number-ID}/business_compliance_info',
    tags: ['Business Compliance'],
    summary: 'Get Business Compliance Information',
    description:
      'Retrieve comprehensive business compliance information for a WhatsApp Business Account phone number,\nincluding entity details, registration status, and required contact information for regulatory compliance.\n\n\n**Use Cases:**\n- Retrieve business compliance information for regulatory reporting\n- Verify business entity registration status and contact details\n- Access grievance officer and customer care information\n- Support compliance audits and regulatory verification processes\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nCompliance information can be cached for moderate periods, but should be refreshed regularly\nto ensure accuracy for regulatory purposes. Implement appropriate cache invalidation strategies.\n',
    successDescription: 'Successfully retrieved business compliance information',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      fields: v.optional(v.string()),
    }),
  )
  .output(v.partial(v.object({ data: v.array(BusinessComplianceInfoSchema) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionPhoneNumberIDBusinessComplianceInfo = os
  .route({
    method: 'POST',
    path: '/{Version}/{Phone-Number-ID}/business_compliance_info',
    tags: ['Business Compliance'],
    summary: 'Update Business Compliance Information',
    description:
      'Create or update comprehensive business compliance information for a WhatsApp Business Account phone number,\nincluding entity details, registration status, and required contact information for regulatory compliance.\n\n\n**Use Cases:**\n- Set business compliance information for regulatory reporting\n- Update business entity registration status and details\n- Configure grievance officer and customer care contact information\n- Ensure compliance data accuracy for regulatory purposes\n- Support compliance setup for new business operations\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Validation Rules:**\n- `entity_name` is required and must be between 2 and 128 characters\n- `entity_type` is required and must be a valid entity type enum value\n- `entity_type_custom` is mandatory when `entity_type` is "Other"\n- `entity_type_custom` cannot be used with non-"Other" entity types\n- `is_registered` can only be used with "Other" or "Partnership" entity types\n- `grievance_officer_details` is required with complete contact information\n- `customer_care_details` is required with contact information\n- Phone numbers must be valid international format with country code\n- Email addresses must be valid format and under 128 characters\n',
    successDescription: 'Successfully updated business compliance information',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      messaging_product: v.pipe(
        v.literal('whatsapp'),
        v.description("Messaging product identifier, must be 'whatsapp'"),
        v.metadata({ examples: ['whatsapp'] }),
      ),
      entity_name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(128)),
        v.description('Legal name of the business entity'),
        v.metadata({ examples: ['Lucky Shrub Private Limited'] }),
      ),
      entity_type: BusinessEntityTypeSchema,
      entity_type_custom: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(1024)),
          v.description(
            'Custom entity type description when entity_type is "OTHER". Required for OTHER entity type.',
          ),
          v.metadata({ examples: ['Limited Liability Partnership'] }),
        ),
      ),
      is_registered: v.optional(
        v.pipe(
          v.boolean(),
          v.description(
            'Whether the business entity is officially registered with regulatory authorities. Can only be used with "OTHER" or "PARTNERSHIP" entity types.',
          ),
          v.metadata({ examples: [true] }),
        ),
      ),
      grievance_officer_details: GrievanceOfficerUpdateDetailsSchema,
      customer_care_details: CustomerCareUpdateDetailsSchema,
    }),
  )
  .output(
    v.object({
      success: v.pipe(
        v.boolean(),
        v.description('Indicates whether the compliance information was successfully updated'),
        v.metadata({ examples: [true] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionGroupIdInviteLink = os
  .route({
    method: 'POST',
    path: '/{Version}/{group_id}/invite_link',
    summary: 'Create Group Invite Link',
    description: 'Create a new group invite link',
    successDescription: 'Group invite link created successfully',
  })
  .input(
    v.object({
      Version: v.string(),
      group_id: v.string(),
      messaging_product: v.literal('whatsapp'),
    }),
  )
  .output(
    v.partial(
      v.object({
        messaging_product: v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] })),
        invite_link: v.pipe(
          v.string(),
          v.description('Group invite link'),
          v.metadata({ examples: ['https://chat.whatsapp.com/LINK_ID'] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVersionGroupIdInviteLink = os
  .route({
    method: 'DELETE',
    path: '/{Version}/{group_id}/invite_link',
    summary: 'Delete Group Invite Link',
    description: 'Delete an existing group invite link',
    successDescription: 'Group invite link deleted successfully',
  })
  .input(
    v.object({
      Version: v.string(),
      group_id: v.string(),
      messaging_product: v.literal('whatsapp'),
    }),
  )
  .output(
    v.partial(
      v.object({
        messaging_product: v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] })),
        success: v.pipe(v.string(), v.metadata({ examples: ['true'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionGroupIdJoinRequests = os
  .route({
    method: 'GET',
    path: '/{Version}/{group_id}/join_requests',
    summary: 'Get Join Requests',
    description: 'Get a list of open join requests for a group',
    successDescription: 'List of join requests',
  })
  .input(v.object({ Version: v.string(), group_id: v.string() }))
  .output(
    v.partial(
      v.object({
        data: v.array(
          v.partial(
            v.object({
              join_request_id: v.pipe(
                v.string(),
                v.description('Join request ID'),
                v.metadata({ examples: ['MTY0NjcwNDM1OTU6MTIwMzYzNDA0Njk0MjMzODIw'] }),
              ),
              wa_id: v.pipe(
                v.string(),
                v.description('WhatsApp user ID'),
                v.metadata({ examples: ['16505551234'] }),
              ),
              creation_timestamp: v.pipe(
                v.pipe(v.number(), v.integer()),
                v.description('Unix timestamp indicating when the join request was created'),
                v.metadata({ examples: [1755548877] }),
              ),
            }),
          ),
        ),
        paging: PagingInfoSchema,
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionGroupIdJoinRequests = os
  .route({
    method: 'POST',
    path: '/{Version}/{group_id}/join_requests',
    summary: 'Approve Join Requests',
    description: 'Approve one or more join requests',
    successDescription: 'Join requests approval response',
  })
  .input(
    v.object({
      Version: v.string(),
      group_id: v.string(),
      messaging_product: v.literal('whatsapp'),
      join_requests: v.pipe(
        v.array(
          v.pipe(
            v.string(),
            v.description('Join request ID'),
            v.metadata({ examples: ['MTY0NjcwNDM1OTU6MTIwMzYzNDA0Njk0MjMzODIw'] }),
          ),
        ),
        v.description('Array of join request IDs to approve'),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        messaging_product: v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] })),
        approved_join_requests: v.array(
          v.pipe(v.string(), v.description('ID of approved join request')),
        ),
        failed_join_requests: v.array(
          v.partial(v.object({ join_request_id: v.string(), errors: v.array(ErrorSchema) })),
        ),
        errors: v.array(ErrorSchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVersionGroupIdJoinRequests = os
  .route({
    method: 'DELETE',
    path: '/{Version}/{group_id}/join_requests',
    summary: 'Reject Join Requests',
    description: 'Reject one or more join requests',
    successDescription: 'Join requests rejection response',
  })
  .input(
    v.object({
      Version: v.string(),
      group_id: v.string(),
      messaging_product: v.literal('whatsapp'),
      join_requests: v.pipe(
        v.array(v.pipe(v.string(), v.description('Join request ID'))),
        v.description('Array of join request IDs to reject'),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        messaging_product: v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] })),
        rejected_join_requests: v.array(
          v.pipe(v.string(), v.description('ID of rejected join request')),
        ),
        failed_join_requests: v.array(
          v.partial(v.object({ join_request_id: v.string(), errors: v.array(ErrorSchema) })),
        ),
        errors: v.array(ErrorSchema),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionGroupIdParticipants = os
  .route({
    method: 'POST',
    path: '/{Version}/{group_id}/participants',
    summary: 'Add Group Participants',
    description: 'Add participants to group',
    successDescription: 'Participants addition request processed',
  })
  .input(
    v.object({
      Version: v.string(),
      group_id: v.string(),
      messaging_product: v.literal('whatsapp'),
      participants: v.pipe(
        v.pipe(
          v.array(
            v.object({
              user: v.pipe(
                v.string(),
                v.description('WhatsApp user phone number or WhatsApp user ID'),
                v.metadata({ examples: ['+17865347866'] }),
              ),
            }),
          ),
          v.minLength(1),
          v.maxLength(8),
        ),
        v.description('Array of phone numbers or WhatsApp IDs to remove (max 8 participants)'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVersionGroupIdParticipants = os
  .route({
    method: 'DELETE',
    path: '/{Version}/{group_id}/participants',
    summary: 'Remove Group Participants',
    description: 'Remove participants from group',
    successDescription: 'Participants removal request processed',
  })
  .input(
    v.object({
      Version: v.string(),
      group_id: v.string(),
      messaging_product: v.literal('whatsapp'),
      participants: v.pipe(
        v.pipe(
          v.array(
            v.object({
              user: v.pipe(
                v.string(),
                v.description('WhatsApp user phone number or WhatsApp user ID'),
                v.metadata({ examples: ['+17865347866'] }),
              ),
            }),
          ),
          v.minLength(1),
          v.maxLength(8),
        ),
        v.description('Array of phone numbers or WhatsApp IDs to remove (max 8 participants)'),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionGroupId = os
  .route({
    method: 'GET',
    path: '/{Version}/{group_id}',
    summary: 'Get Group Info',
    description: 'Retrieve metadata about a single group',
    successDescription: 'Group information',
  })
  .input(v.object({ Version: v.string(), group_id: v.string(), fields: v.optional(v.string()) }))
  .output(GroupInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionGroupId = os
  .route({
    method: 'POST',
    path: '/{Version}/{group_id}',
    summary: 'Update Group Settings',
    description: 'Update the subject, description, and photo of a group',
    successDescription: 'Group settings updated successfully',
  })
  .input(
    v.object({
      Version: v.string(),
      group_id: v.string(),
      messaging_product: v.literal('whatsapp'),
      subject: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(128)),
          v.description('The new subject for the group'),
          v.metadata({ examples: ['Watch Enthusiasts'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(2048)),
          v.description('The new description for the group'),
          v.metadata({
            examples: [
              'Join our community to discuss the latest timepieces, share watch reviews, and connect with fellow horology enthusiasts.',
            ],
          }),
        ),
      ),
      profile_picture_file: v.optional(
        v.pipe(v.string(), v.description('Path to an image file for group profile picture')),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVersionGroupId = os
  .route({
    method: 'DELETE',
    path: '/{Version}/{group_id}',
    summary: 'Delete Group',
    description: 'Delete the group and remove all participants, including the business',
    successDescription: 'Group deletion successful',
  })
  .input(v.object({ Version: v.string(), group_id: v.string() }))
  .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionMediaID = os
  .route({
    method: 'GET',
    path: '/{Version}/{Media-ID}',
    tags: ['Media'],
    summary: 'Retrieve Media URL',
    description:
      'To retrieve your media’s URL, make a **GET** call to **`/{{Media-ID}}`**. Use the returned URL to download the media file. Note that clicking this URL (i.e. performing a generic GET) will not return the media; you must include an access token. For more information, see [Download Media](https://developers.facebook.com/docs/business-messaging/whatsapp/business-phone-numbers/media#download-media).\n\nYou can also use the optional query **`?phone_number_id`** for **`Retrieve Media URL`** and **`Delete Media`**. This parameter checks to make sure the media belongs to the phone number before retrieval or deletion.\n\n#### Response\n\nA successful response includes an object with a media URL. The URL is only valid for 5 minutes. To use this URL, see [Download Media](https://developers.facebook.com/docs/business-messaging/whatsapp/business-phone-numbers/media#download-media).',
    successDescription: 'Retrieve Media URL',
  })
  .input(
    v.object({
      Version: v.string(),
      'Media-ID': v.string(),
      phone_number_id: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['<PHONE_NUMBER_ID>'] })),
      ),
    }),
  )
  .output(
    v.partial(
      v.object({
        file_size: v.pipe(v.string(), v.metadata({ examples: ['303833'] })),
        id: v.pipe(v.string(), v.metadata({ examples: ['2621233374848975'] })),
        messaging_product: v.pipe(v.string(), v.metadata({ examples: ['whatsapp'] })),
        mime_type: v.pipe(v.string(), v.metadata({ examples: ['image/jpeg'] })),
        sha256: v.pipe(v.string(), v.metadata({ examples: ['<HASH>'] })),
        url: v.pipe(v.string(), v.metadata({ examples: ['<URL>'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVersionMediaID = os
  .route({
    method: 'DELETE',
    path: '/{Version}/{Media-ID}',
    tags: ['Media'],
    summary: 'Delete Media',
    description:
      'To delete media, make a **DELETE** call to the ID of the media you want to delete.\n\n## Prerequisites\n- [User Access Token](https://developers.facebook.com/docs/facebook-login/access-tokens#usertokens) with **`whatsapp_business_messaging`** permission\n- Media object ID from either uploading media endpoint or media message Webhooks',
    successDescription: 'Delete Media',
  })
  .input(
    v.object({
      Version: v.string(),
      'Media-ID': v.string(),
      phone_number_id: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['<PHONE_NUMBER_ID>'] })),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionMediaURL = os
  .route({
    method: 'GET',
    path: '/{Version}/{Media-URL}',
    tags: ['Media'],
    summary: 'Download Media',
    description:
      'Download media files using URLs obtained from media retrieval endpoints.\nRequires User Access Token with whatsapp_business_messaging permission.\nMedia URLs expire after 5 minutes and must be re-retrieved if expired.\nReturns binary content with appropriate MIME type headers.\n',
    successDescription: 'Download Media',
  })
  .input(v.object({ Version: v.string(), 'Media-URL': v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionMessageHistoryIDEvents = os
  .route({
    method: 'GET',
    path: '/{Version}/{Message-History-ID}/events',
    tags: ['Message History Events'],
    summary: 'Get WhatsApp Message History Events',
    description:
      'Retrieve paginated message delivery status events for a specific message history entry,\nincluding delivery status occurrences, timestamps, and application information.\n\n\n**Use Cases:**\n- Track detailed message delivery status events and transitions\n- Monitor delivery status occurrence timestamps\n- Retrieve application information for delivery events\n- Debug message delivery issues and status changes\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nMessage history events can be cached for short periods, but delivery status events\nmay change frequently. Implement appropriate cache invalidation strategies.\n\n\n**Pagination:**\nThis endpoint supports cursor-based pagination. Use the `after` and `before` cursors\nfrom the response to navigate through results.\n',
    successDescription: 'Successfully retrieved WhatsApp message history events',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Message-History-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      status_filter: v.optional(WhatsAppMessageDeliveryStatusSchema),
      fields: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
    }),
  )
  .output(MessageHistoryEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionMigrationIntentID = os
  .route({
    method: 'GET',
    path: '/{Version}/{Migration-Intent-ID}',
    tags: ['Migration Intent'],
    summary: 'Get Migration Intent Details',
    description:
      'Retrieve comprehensive details about a WhatsApp Business Account migration intent,\nincluding its current status and migration information.\n\n\n**Use Cases:**\n- Monitor migration intent lifecycle and status changes\n- Verify migration intent configuration and current state\n- Check migration progress and completion status\n- Retrieve migration intent details for business workflows\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nMigration intent details can be cached for short periods, but status information may change\nfrequently during migration processes. Implement appropriate cache invalidation strategies.\n',
    successDescription: 'Successfully retrieved migration intent details',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Migration-Intent-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      fields: v.optional(v.string()),
    }),
  )
  .output(WhatsAppBusinessAccountMigrationIntentSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionPreVerifiedPhoneNumberID = os
  .route({
    method: 'GET',
    path: '/{Version}/{Pre-Verified-Phone-Number-ID}',
    tags: ['Pre-Verified Phone Numbers'],
    summary: 'Get Pre-Verified Phone Number Details',
    description:
      'Retrieve details about a specific pre-verified phone number, including validation\nstatus, formatting information, and any associated error messages.\n\n\n**Use Cases:**\n- Check validation status of a pre-verified phone number\n- Retrieve formatted display version of the phone number\n- Get country code and formatting information\n- Troubleshoot validation errors\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nPhone number details can be cached for moderate periods, but validation status may\nchange. Implement appropriate cache invalidation strategies.\n',
    successDescription: 'Successfully retrieved pre-verified phone number details',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Pre-Verified-Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      fields: v.optional(v.string()),
    }),
  )
  .output(PreVerifiedPhoneNumberValidationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVersionPreVerifiedPhoneNumberID = os
  .route({
    method: 'DELETE',
    path: '/{Version}/{Pre-Verified-Phone-Number-ID}',
    tags: ['Pre-Verified Phone Numbers'],
    summary: 'Delete Pre-Verified Phone Number',
    description:
      'Delete a pre-verified phone number from the system. This operation removes the\nphone number from your pre-verified list and cannot be undone.\n\n\n**Use Cases:**\n- Remove phone numbers that are no longer needed\n- Clean up invalid or incorrect pre-verified phone numbers\n- Manage phone number lifecycle and cleanup\n\n\n**Important Notes:**\n- This operation is irreversible\n- Deleted phone numbers cannot be recovered\n- Ensure the phone number is not in active use before deletion\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n',
    successDescription: 'Successfully deleted pre-verified phone number',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Pre-Verified-Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
    }),
  )
  .output(
    v.partial(
      v.object({
        success: v.pipe(
          v.boolean(),
          v.description('Indicates whether the deletion was successful'),
          v.metadata({ examples: [true] }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionPreVerifiedPhoneNumberIDPartners = os
  .route({
    method: 'GET',
    path: '/{Version}/{Pre-Verified-Phone-Number-ID}/partners',
    tags: ['Pre-Verified Phone Number Partners'],
    summary: 'Get Pre-Verified Phone Number Partners',
    description:
      'Retrieve the list of partner businesses that have been granted access to a specific\nWhatsApp Business Pre-Verified Phone Number.\n\n\n**Use Cases:**\n- Monitor partner business relationships and access permissions\n- Verify which businesses have access to shared pre-verified phone numbers\n- Retrieve partner business information for operational purposes\n- Validate partnership configurations before business operations\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nPartner information can be cached for moderate periods, but partnership relationships\nmay change. Implement appropriate cache invalidation strategies.\n',
    successDescription:
      'Successfully retrieved partner businesses for the pre-verified phone number',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Pre-Verified-Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      fields: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
    }),
  )
  .output(WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionPreVerifiedPhoneNumberIDRequestCode = os
  .route({
    method: 'POST',
    path: '/{Version}/{Pre-Verified-Phone-Number-ID}/request_code',
    tags: ['Pre-Verified Phone Numbers'],
    summary: 'Request Verification Code for Pre-Verified Phone Number',
    description:
      'Request a verification code for a pre-verified phone number via SMS or voice call.\nThis is part of the WhatsApp Business Account onboarding process where pre-approved\nphone numbers must be verified before they can be used for messaging.\n\n\n**Process Flow:**\n1. Call this endpoint to request a verification code\n2. User receives code via SMS or voice call\n3. Use the verify_code endpoint to complete verification\n4. Phone number becomes active for messaging\n\n\n**Rate Limiting:**\n- Limited number of code requests per phone number per time period\n- Exponential backoff recommended for retry attempts\n- Voice calls may have additional restrictions\n\n\n**Language Support:**\nVerification messages are sent in the specified language when available.\nFalls back to English (en_US) if the requested language is not supported.\n\n\n**Security Considerations:**\n- Codes expire after a short time period\n- Limited number of verification attempts allowed\n- Phone number must be pre-verified and owned by requesting business\n',
    successDescription: 'Successfully requested verification code',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Pre-Verified-Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      code_method: v.pipe(
        v.picklist(['SMS', 'VOICE']),
        v.description('Method for receiving the verification code'),
        v.metadata({ examples: ['SMS'] }),
      ),
      language: v.pipe(
        v.pipe(v.string(), v.regex(/^[a-z]{2}_[A-Z]{2}$/), v.codePoints(5)),
        v.description('Language locale for the verification message'),
        v.metadata({ examples: ['en_US'] }),
      ),
    }),
  )
  .output(RequestCodeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionPreVerifiedPhoneNumberIDVerifyCode = os
  .route({
    method: 'POST',
    path: '/{Version}/{Pre-Verified-Phone-Number-ID}/verify_code',
    tags: ['Pre-Verified Phone Numbers'],
    summary: 'Verify OTP Code for Pre-Verified Phone Number',
    description:
      'Verify the OTP code received for a pre-verified phone number to complete the\nverification process. This endpoint validates the code and updates the verification\nstatus of the phone number.\n\n\n**Use Cases:**\n- Complete phone number verification during WhatsApp Business onboarding\n- Verify ownership of phone numbers for business messaging\n- Enable phone numbers for WhatsApp Business API usage\n\n\n**Rate Limiting:**\nThis endpoint has specific rate limits to prevent abuse:\n- 125 requests per hour for business use cases\n- Standard Graph API rate limits also apply\n\n\n**Code Validation:**\n- Codes are time-sensitive and expire after a set period\n- Each code can only be used once\n- Invalid or expired codes will result in verification failure\n\n\n**Error Handling:**\n- Invalid codes return 400 Bad Request\n- Expired codes return 422 Unprocessable Entity\n- Rate limit exceeded returns 429 Too Many Requests\n',
    successDescription: 'Successfully verified the OTP code',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Pre-Verified-Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      code: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]{6}$/)),
        v.description('6-digit verification code received via SMS or voice'),
        v.metadata({ examples: ['123456'] }),
      ),
    }),
  )
  .output(VerifyCodeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionSolutionIDAccessToken = os
  .route({
    method: 'GET',
    path: '/{Version}/{Solution-ID}/access_token',
    tags: ['Multi-Partner Solutions'],
    summary: 'Get Multi-Partner Solution Access Token',
    description:
      'Retrieve a granular BISU access token for accessing customer business resources through the Multi-Partner Solution. The token provides secure, scoped access to WhatsApp Business Accounts that have been shared with the solution.\n\n\n**Use Cases:**\n- Obtain secure access tokens for partner applications to access customer business resources\n- Enable multi-tenant partner architectures with dedicated tokens per customer business\n- Support secure API operations on shared WhatsApp Business Accounts\n- Implement proper security boundaries between different customer businesses\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Token Management:**\nAccess tokens are time-limited and should be refreshed before expiration. Store tokens securely and implement proper token rotation strategies.\n',
    successDescription: 'Successfully retrieved granular BISU access token',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Solution-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      business_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
    }),
  )
  .output(WhatsAppBusinessSolutionAccessTokenSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionSolutionIDAcceptDeactivationRequest = os
  .route({
    method: 'POST',
    path: '/{Version}/{Solution-ID}/accept_deactivation_request',
    tags: ['WhatsApp Business Solution Management'],
    summary: 'Accept WhatsApp Business Solution Deactivation Request',
    description:
      'Accepts a pending deactivation request for a WhatsApp Business Multi-Partner Solution.\n\n\nThis endpoint completes the partner approval workflow by accepting a deactivation request\nthat was previously initiated by another solution partner. Upon successful acceptance,\nthe solution status transitions from ACTIVE to DEACTIVATED, and the pending request\nstatus changes from PENDING_DEACTIVATION to NONE.\n\n\n**Important Business Logic:**\n\n- Solution must be in ACTIVE status with PENDING_DEACTIVATION pending status\n\n- All outstanding payments and invoices must be settled before acceptance\n\n- Active marketing campaigns must be concluded or transferred\n\n- Webhook notifications will be sent to all solution partners upon completion\n\n- Solution resources and permissions will be cleaned up according to policy\n',
    successDescription:
      'Deactivation request accepted successfully. Solution status updated to DEACTIVATED.\n',
  })
  .input(
    v.object({
      Version: v.pipe(
        v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        v.metadata({ examples: ['v23.0'] }),
      ),
      'Solution-ID': v.pipe(v.string(), v.metadata({ examples: ['12345678901234567'] })),
      fields: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['id,name,status,status_for_pending_request'] })),
      ),
    }),
  )
  .output(WhatsAppBusinessSolutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionSolutionIDAccept = os
  .route({
    method: 'POST',
    path: '/{Version}/{Solution-ID}/accept',
    tags: ['Multi-Partner Solutions', 'WhatsApp Business API'],
    summary: 'Accept Multi-Partner Solution Invitation',
    description:
      "Accept an invitation to participate in a Multi-Partner Solution as a partner application.\nThis endpoint transitions the partner's status from NOTIFICATION_SENT to ACCEPTED,\nenabling the solution to progress toward ACTIVE status once all required partners accept.\n\n\n**Use Cases:**\n- Accept partnership invitations for Multi-Partner Solutions\n- Activate partner participation in existing solutions\n- Confirm partner app's commitment to solution terms and conditions\n- Enable solution workflow progression from INITIATED to ACTIVE status\n\n\n**Business Logic:**\n- Only invited partner apps can accept solution invitations\n- Solution must be in INITIATED status to accept partnerships\n- Partner status transitions from NOTIFICATION_SENT to ACCEPTED\n- Solution may become ACTIVE once all required partners accept\n- Acceptance creates formal partnership agreement between apps\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Validation:**\n- Partner app must have received a valid solution invitation\n- Solution must exist and be accessible to the partner app\n- Partner app must have proper permissions and capabilities\n- Acceptance request must include valid partner app identification\n",
    successDescription:
      "Multi-Partner Solution invitation accepted successfully. The partner's status has been\nupdated to ACCEPTED and the solution may progress toward ACTIVE status.\n",
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Solution-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      partner_app_id: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        v.description(
          'ID of the partner application accepting the solution invitation.\nThis must match the app ID that received the original invitation.\n',
        ),
        v.metadata({ examples: ['9876543210987654'] }),
      ),
      log_session_id: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Optional session identifier for logging and debugging purposes.\nUsed to track the acceptance flow across multiple API calls.\n',
          ),
          v.metadata({ examples: ['session_12345_accept_solution'] }),
        ),
      ),
    }),
  )
  .output(WhatsAppBusinessSolutionAcceptResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionSolutionID = os
  .route({
    method: 'GET',
    path: '/{Version}/{Solution-ID}',
    tags: ['Multi-Partner Solutions'],
    summary: 'Get Multi-Partner Solution Details',
    description:
      'Retrieve comprehensive details about a Multi-Partner Solution, including its current status,\npending status transitions, ownership information, and granted permissions.\n\n\n**Use Cases:**\n- Monitor solution lifecycle and status changes\n- Verify solution configuration before business onboarding\n- Check pending approval requests and status transitions\n- Retrieve solution ownership and permission details\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nSolution details can be cached for short periods, but status information may change\nfrequently during transitions. Implement appropriate cache invalidation strategies.\n',
    successDescription: 'Successfully retrieved Multi-Partner Solution details',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Solution-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      fields: v.optional(v.string()),
    }),
  )
  .output(WhatsAppBusinessSolutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionSolutionIDRejectDeactivationRequest = os
  .route({
    method: 'POST',
    path: '/{Version}/{Solution-ID}/reject_deactivation_request',
    tags: ['Multi-Partner Solutions'],
    summary: 'Reject Multi-Partner Solution Deactivation Request',
    description:
      'Reject a pending deactivation request for a Multi-Partner Solution. This endpoint allows\nsolution partners to decline deactivation requests from solution owners, maintaining the\nsolution in its current active operational state.\n\n\n**Use Cases:**\n- Reject deactivation requests from solution owners\n- Maintain active solution partnerships when deactivation is not appropriate\n- Respond programmatically to deactivation requests through API integration\n- Keep solutions operational when business requirements or partnerships change\n\n\n**Business Logic:**\n- Solution status remains ACTIVE after successful rejection\n- StatusForPendingRequest transitions from PENDING_DEACTIVATION to NONE\n- All existing solution configurations and permissions are preserved\n- Solution partners receive notifications about the rejection decision\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Permissions:**\nRequires whatsapp_business_management permission and valid solution partnership relationship.\n',
    successDescription: 'Successfully rejected the deactivation request',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Solution-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      fields: v.optional(v.string()),
      reject_deactivation_request: v.pipe(
        v.boolean(),
        v.description('Set to true to reject the pending deactivation request'),
        v.metadata({ examples: [true] }),
      ),
    }),
  )
  .output(WhatsAppBusinessSolutionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionSolutionIDReject = os
  .route({
    method: 'POST',
    path: '/{Version}/{Solution-ID}/reject',
    tags: ['Multi-Partner Solutions'],
    summary: 'Reject Multi-Partner Solution Request',
    description:
      'Reject a pending partnership request or deactivation request for a Multi-Partner Solution.\nThis endpoint allows solution owners to decline incoming requests and maintain control\nover their solution partnerships and lifecycle.\n\n\n**Use Cases:**\n- Reject partnership requests from unauthorized or incompatible applications\n- Decline deactivation requests to keep solutions active\n- Maintain solution security and partnership quality\n- Control solution access and collaboration boundaries\n\n\n**Request Types:**\n- `PARTNERSHIP_REQUEST`: Reject an incoming partnership request from another app\n- `DEACTIVATION_REQUEST`: Reject a request to deactivate the solution\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Business Logic:**\n- Only solution owners can reject requests for their solutions\n- Partnership rejections require the partner_app_id parameter\n- Rejection actions are permanent and cannot be undone through this API\n- Rejected requests may need to be resubmitted through proper channels\n',
    successDescription: 'Successfully rejected the Multi-Partner Solution request',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Solution-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      request_type: v.pipe(
        v.picklist(['PARTNERSHIP_REQUEST', 'DEACTIVATION_REQUEST']),
        v.description('Type of request being rejected'),
        v.metadata({ examples: ['PARTNERSHIP_REQUEST'] }),
      ),
      rejection_reason: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(500)),
          v.description('Optional reason for rejecting the request'),
          v.metadata({
            examples: ['Partnership terms do not align with our business requirements'],
          }),
        ),
      ),
      partner_app_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+$/)),
          v.description(
            'The app ID of the requesting partner. Required when request_type is PARTNERSHIP_REQUEST, not used for DEACTIVATION_REQUEST',
          ),
          v.metadata({ examples: ['1234567890123456'] }),
        ),
      ),
    }),
  )
  .output(SolutionRejectResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionSolutionIDSendDeactivationRequest = os
  .route({
    method: 'POST',
    path: '/{Version}/{Solution-ID}/send_deactivation_request',
    tags: ['Multi-Partner Solutions'],
    summary: 'Send Multi-Partner Solution Deactivation Request',
    description:
      'Submit a deactivation request for a Multi-Partner Solution. This initiates\na workflow to transition the solution from its current state to deactivated,\nfollowing proper business validation and approval processes.\n\n\n**Use Cases:**\n- Request deactivation of an active Multi-Partner Solution\n- Initiate solution lifecycle transition management\n- Trigger business workflow for solution deactivation approval\n- Programmatically manage solution lifecycle states\n\n\n**Business Logic:**\n- Solution must be in ACTIVE or INITIATED state to be eligible for deactivation\n- Deactivation requests are processed asynchronously\n- Solution status will transition to PENDING_DEACTIVATION during processing\n- Final deactivation requires business approval workflow completion\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Workflow:**\n1. Validate solution ownership and permissions\n2. Check solution eligibility for deactivation\n3. Submit deactivation request to business workflow\n4. Return confirmation with tracking identifier\n',
    successDescription: 'Successfully submitted deactivation request',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Solution-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      reason: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(500)),
          v.description('Optional reason for the deactivation request'),
          v.metadata({ examples: ['Solution no longer needed for current business operations'] }),
        ),
      ),
    }),
  )
  .output(WhatsAppBusinessSolutionDeactivationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionUserIDAssignedWhatsappBusinessAccounts = os
  .route({
    method: 'GET',
    path: '/{Version}/{User-ID}/assigned_whatsapp_business_accounts',
    tags: ['Assigned WhatsApp Business Accounts'],
    summary: 'Get Assigned WhatsApp Business Accounts',
    description:
      'Retrieve WhatsApp Business Accounts that have been assigned to a specific user.\nThis endpoint provides information about account assignments, permissions, and\ncurrent status corresponding to the GraphAssignedWhatsAppBusinessAccountsEdge node.\n\n\n**Use Cases:**\n- Retrieve all WhatsApp Business Accounts assigned to a user\n- Check user permissions for specific accounts\n- Monitor account assignment status and changes\n- Validate user access before performing business operations\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nAssignment information can be cached for short periods, but permissions and status\nmay change frequently. Implement appropriate cache invalidation strategies.\n',
    successDescription: 'Successfully retrieved assigned WhatsApp Business Accounts',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'User-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      fields: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
    }),
  )
  .output(AssignedAccountsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionWhatsAppAccountNumberID = os
  .route({
    method: 'GET',
    path: '/{Version}/{WhatsApp-Account-Number-ID}',
    tags: ['WhatsApp Account Numbers'],
    summary: 'Get WhatsApp Account Number Details',
    description:
      'Retrieve comprehensive details about a WhatsApp Account Number, including its current status,\nverification information, quality rating, and configuration settings.\n\n**Use Cases:**\n- Monitor account number status and quality rating\n- Verify account number configuration before messaging operations\n- Check verification and approval status\n- Retrieve display name and business profile information\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Caching:**\nAccount number details can be cached for short periods, but status information may change\nfrequently. Implement appropriate cache invalidation strategies.\n',
    successDescription: 'Successfully retrieved WhatsApp Account Number details',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'WhatsApp-Account-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      fields: v.optional(v.string()),
    }),
  )
  .output(WhatsAppAccountNumberSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionWhatsAppBusinessAccountIDAssignedUsers = os
  .route({
    method: 'GET',
    path: '/{Version}/{WhatsApp-Business-Account-ID}/assigned_users',
    tags: ['WhatsApp Business Account Users'],
    summary: 'List Assigned Users',
    description:
      'Retrieve a list of users assigned to the WhatsApp Business Account with their permissions\nand user details. This endpoint supports pagination and filtering capabilities.\n\n\n**Use Cases:**\n- Audit user access to WhatsApp Business Account\n- Retrieve user permission assignments for compliance\n- List all users with access for management purposes\n- Monitor user access patterns and assignments\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nUser assignment data can be cached for short periods, but permission changes may occur\nfrequently. Implement appropriate cache invalidation strategies.\n',
    successDescription: 'Successfully retrieved assigned users list',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'WhatsApp-Business-Account-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      business: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      fields: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
    }),
  )
  .output(AssignedUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionWhatsAppBusinessAccountIDAssignedUsers = os
  .route({
    method: 'POST',
    path: '/{Version}/{WhatsApp-Business-Account-ID}/assigned_users',
    tags: ['WhatsApp Business Account Users'],
    summary: 'Add User to WhatsApp Business Account',
    description:
      'Add a user to the WhatsApp Business Account with specified permission tasks.\nThis operation grants the user access to perform specific actions on the account\nbased on the provided permission tasks.\n\n\n**Use Cases:**\n- Grant user access to WhatsApp Business Account management\n- Assign specific permission tasks for granular access control\n- Add new team members to WhatsApp Business Account operations\n- Configure user permissions for different business roles\n\n\n**Permission Tasks:**\nDifferent permission tasks grant access to different WhatsApp Business Account features:\n- MANAGE: General account management permissions\n- DEVELOP: Development and API access permissions\n- MANAGE_TEMPLATES: Message template management\n- MANAGE_PHONE: Phone number management\n- MESSAGING: Send and receive messages\n- FULL_CONTROL: Complete access to all account features\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n',
    successDescription: 'Successfully added user to WhatsApp Business Account',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'WhatsApp-Business-Account-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
    }),
  )
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVersionWhatsAppBusinessAccountIDAssignedUsers = os
  .route({
    method: 'DELETE',
    path: '/{Version}/{WhatsApp-Business-Account-ID}/assigned_users',
    tags: ['WhatsApp Business Account Users'],
    summary: 'Remove User from WhatsApp Business Account',
    description:
      "Remove a user's access from the WhatsApp Business Account. This operation revokes\nall permissions and access rights for the specified user on the account.\n\n\n**Use Cases:**\n- Revoke user access when they leave the organization\n- Remove temporary access grants\n- Clean up user permissions for security compliance\n- Manage user lifecycle and access control\n\n\n**Important Notes:**\n- This operation removes ALL permissions for the user on this WhatsApp Business Account\n- The user will lose access to all account features and data\n- This action cannot be undone - the user must be re-added if access is needed again\n- Webhooks may be triggered to notify of user access changes\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n",
    successDescription: 'Successfully removed user from WhatsApp Business Account',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'WhatsApp-Business-Account-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
    }),
  )
  .output(SuccessResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionPhoneNumberIDConversationalAutomation = os
  .route({
    method: 'POST',
    path: '/{Version}/{Phone-Number-ID}/conversational_automation',
    tags: ['Conversational Automation'],
    summary: 'Configure Conversational Automation',
    description:
      'Configure conversational automation settings for a WhatsApp Business Account phone number,\nincluding welcome messages, conversation prompts (ice breakers), and bot commands.\n\n\n**Use Cases:**\n- Set up automated welcome messages for new customer conversations\n- Configure conversation prompts to guide customer interactions\n- Define bot commands for common customer service scenarios\n- Update existing automation settings\n- Enable or disable specific automation features\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Validation:**\n- Command names must be unique within the same phone number\n- Prompts and command descriptions must comply with WhatsApp Business policies\n- Maximum limits are enforced for prompts and commands\n',
    successDescription: 'Successfully configured conversational automation settings',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      enable_welcome_message: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to enable welcome messages for new conversations'),
          v.metadata({ examples: [true] }),
        ),
      ),
      prompts: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.array(
                v.pipe(
                  v.pipe(v.string(), v.maxCodePoints(80)),
                  v.description('Individual conversation prompt text'),
                  v.metadata({ examples: ['How can I help you today?'] }),
                ),
              ),
              v.maxLength(3),
            ),
            [],
          ),
          v.description(
            'List of conversation prompts (ice breakers) to help guide customer interactions',
          ),
          v.metadata({
            examples: [
              [
                'How can I help you today?',
                'What product are you interested in?',
                'Do you need support?',
              ],
            ],
          }),
        ),
      ),
      commands: v.optional(
        v.pipe(
          v.optional(v.pipe(v.array(BotCommandSchema), v.maxLength(30)), []),
          v.description('List of bot commands for automated responses'),
          v.metadata({
            examples: [
              [
                { command_name: 'help', command_description: 'Get help with your order' },
                { command_name: 'status', command_description: 'Check your order status' },
              ],
            ],
          }),
        ),
      ),
    }),
  )
  .output(ConversationalAutomationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionBusinessIDExtendedcredits = os
  .route({
    method: 'GET',
    path: '/{Version}/{Business-ID}/extendedcredits',
    tags: ['Billing'],
    summary: 'Get credit lines',
    description:
      '- Endpoint reference: [Business > Extendedcredits](https://developers.facebook.com/docs/marketing-api/reference/extended-credit/)',
    successDescription: 'Example response',
  })
  .input(v.object({ Version: v.string(), 'Business-ID': v.string() }))
  .output(
    v.partial(
      v.object({
        data: v.pipe(
          v.array(
            v.partial(
              v.object({
                id: v.pipe(v.string(), v.metadata({ examples: ['1972385232742146'] })),
                legal_entity_name: v.pipe(v.string(), v.metadata({ examples: ['Lucky Shrub'] })),
              }),
            ),
          ),
          v.metadata({
            examples: [[{ id: '1972385232742146', legal_entity_name: 'Lucky Shrub' }]],
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionWABAIDFlows = os
  .route({
    method: 'GET',
    path: '/{Version}/{WABA-ID}/flows',
    tags: ['Flows', 'Create Flow'],
    summary: 'List Flows',
    description: 'List Flows',
    successDescription: 'List Flows',
  })
  .input(v.object({ Version: v.string(), 'WABA-ID': v.string() }))
  .output(
    v.partial(
      v.object({
        data: v.pipe(
          v.array(
            v.partial(
              v.object({
                categories: v.pipe(
                  v.array(v.pipe(v.string(), v.metadata({ examples: ['SIGN_UP'] }))),
                  v.metadata({ examples: [['SIGN_UP']] }),
                ),
                id: v.pipe(v.string(), v.metadata({ examples: ['flow-1'] })),
                name: v.pipe(v.string(), v.metadata({ examples: ['my first flow'] })),
                status: v.pipe(v.string(), v.metadata({ examples: ['DRAFT'] })),
                validation_errors: v.pipe(v.array(v.any()), v.metadata({ examples: [[]] })),
              }),
            ),
          ),
          v.metadata({
            examples: [
              [
                {
                  categories: ['SIGN_UP'],
                  id: 'flow-1',
                  name: 'my first flow',
                  status: 'DRAFT',
                  validation_errors: [],
                },
                {
                  categories: ['SIGN_UP', 'SIGN_IN'],
                  id: 'flow-2',
                  name: 'my second flow',
                  status: 'DRAFT',
                  validation_errors: [
                    {
                      column_end: 30,
                      column_start: 17,
                      error: 'INVALID_PROPERTY',
                      error_type: 'JSON_SCHEMA_ERROR',
                      line_end: 46,
                      line_start: 46,
                      message:
                        'The property "initial-text" cannot be specified at "$root/screens/0/layout/children/2/children/0".',
                    },
                  ],
                },
                {
                  categories: ['CONTACT_US'],
                  id: 'flow-3',
                  name: 'another flow',
                  status: 'PUBLISHED',
                  validation_errors: [],
                },
              ],
            ],
          }),
        ),
        paging: v.partial(
          v.object({
            cursors: v.partial(
              v.object({
                after: v.pipe(v.string(), v.metadata({ examples: ['QVFIUnZAWV...'] })),
                before: v.pipe(v.string(), v.metadata({ examples: ['QVFIUnpKT...'] })),
              }),
            ),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionWABAIDFlows = os
  .route({
    method: 'POST',
    path: '/{Version}/{WABA-ID}/flows',
    tags: ['Flows', 'Create Flow'],
    summary: 'Create Flow',
    description:
      'Creates a new flow. To clone an existing flow you can add the parameter\n\n`"clone_flow_id": "original-flow-id"`',
    successDescription: 'Create Flow',
  })
  .input(v.object({ Version: v.string(), 'WABA-ID': v.string() }))
  .output(v.partial(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['flow-1'] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionWABAIDMigrateFlows = os
  .route({
    method: 'POST',
    path: '/{Version}/{WABA-ID}/migrate_flows',
    tags: ['Flows', 'Create Flow'],
    summary: 'Migrate Flows',
    description:
      'Creates a copy of existing flows from source WABA to destination WABA with the same names.',
    successDescription: 'Migrate Flows',
  })
  .input(v.object({ Version: v.string(), 'WABA-ID': v.string() }))
  .output(
    v.partial(
      v.object({
        failed_flows: v.pipe(
          v.array(
            v.partial(
              v.object({
                error_code: v.pipe(v.string(), v.metadata({ examples: ['4233041'] })),
                error_message: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: ['Flows Migration Error: Flow name not found in source WABA.'],
                  }),
                ),
                source_name: v.pipe(v.string(), v.metadata({ examples: ['leadgen'] })),
              }),
            ),
          ),
          v.metadata({
            examples: [
              [
                {
                  error_code: '4233041',
                  error_message: 'Flows Migration Error: Flow name not found in source WABA.',
                  source_name: 'leadgen',
                },
              ],
            ],
          }),
        ),
        migrated_flows: v.pipe(
          v.array(
            v.partial(
              v.object({
                migrated_id: v.pipe(v.string(), v.metadata({ examples: ['dest-flow-1'] })),
                source_id: v.pipe(v.string(), v.metadata({ examples: ['source-flow-1'] })),
                source_name: v.pipe(v.string(), v.metadata({ examples: ['appointment'] })),
              }),
            ),
          ),
          v.metadata({
            examples: [
              [
                {
                  migrated_id: 'dest-flow-1',
                  source_id: 'source-flow-1',
                  source_name: 'appointment',
                },
              ],
            ],
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionFlowID = os
  .route({
    method: 'GET',
    path: '/{Version}/{Flow-ID}',
    tags: ['Flows', 'Get Endpoint Metrics'],
    summary: 'Get Flow',
    description: 'Can request specific fields by enabling the \\`fields\\` query param',
    successDescription:
      'Get Flow / Get Preview URL / Get Endpoint Request Count Metric / Get Endpoint Request Error Metric / Get Endpoint Request Error Rate Metric / Get Endpoint Request Latencies Metric / Get Endpoint Availability Metric',
  })
  .input(
    v.object({
      Version: v.string(),
      'Flow-ID': v.string(),
      fields: v.optional(
        v.pipe(
          v.string(),
          v.metadata({
            examples: [
              'id,name,categories,preview,status,validation_errors,json_version,data_api_version,data_channel_uri,health_status,whatsapp_business_account,application',
            ],
          }),
        ),
      ),
      date_format: v.optional(v.pipe(v.string(), v.metadata({ examples: ['U'] }))),
    }),
  )
  .output(
    v.partial(
      v.object({
        application: v.partial(
          v.object({
            id: v.pipe(v.string(), v.metadata({ examples: ['app-1'] })),
            link: v.pipe(
              v.string(),
              v.metadata({ examples: ['https://www.facebook.com/games/?app_id=app-1'] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['My Awesome App'] })),
          }),
        ),
        categories: v.pipe(
          v.array(v.pipe(v.string(), v.metadata({ examples: ['OTHER'] }))),
          v.metadata({ examples: [['OTHER']] }),
        ),
        data_api_version: v.pipe(v.string(), v.metadata({ examples: ['3.0'] })),
        data_channel_uri: v.pipe(v.string(), v.metadata({ examples: ['https://example.com'] })),
        health_status: v.partial(
          v.object({
            can_send_message: v.pipe(v.string(), v.metadata({ examples: ['BLOCKED'] })),
            entities: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    can_send_message: v.pipe(v.string(), v.metadata({ examples: ['AVAILABLE'] })),
                    entity_type: v.pipe(v.string(), v.metadata({ examples: ['FLOW'] })),
                    errors: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            error_code: v.pipe(v.number(), v.metadata({ examples: [141006] })),
                            error_description: v.pipe(
                              v.string(),
                              v.metadata({
                                examples: [
                                  'There is an error with the payment method. This will block business initiated conversations.',
                                ],
                              }),
                            ),
                            possible_solution: v.pipe(
                              v.string(),
                              v.metadata({
                                examples: [
                                  'There was an error with your payment method. Please add a new payment method to the account.',
                                ],
                              }),
                            ),
                          }),
                        ),
                      ),
                      v.metadata({
                        examples: [
                          [
                            {
                              error_code: 141006,
                              error_description:
                                'There is an error with the payment method. This will block business initiated conversations.',
                              possible_solution:
                                'There was an error with your payment method. Please add a new payment method to the account.',
                            },
                            {
                              error_code: 141014,
                              error_description: 'The WABA is banned.',
                              possible_solution:
                                'Please visit Business Support Home for more details (https://business.facebook.com/accountquality) on how to appeal the ban.',
                            },
                          ],
                        ],
                      }),
                    ),
                    id: v.pipe(v.string(), v.metadata({ examples: ['flow-1'] })),
                  }),
                ),
              ),
              v.metadata({
                examples: [
                  [
                    { can_send_message: 'AVAILABLE', entity_type: 'FLOW', id: 'flow-1' },
                    {
                      can_send_message: 'BLOCKED',
                      entity_type: 'WABA',
                      errors: [
                        {
                          error_code: 141006,
                          error_description:
                            'There is an error with the payment method. This will block business initiated conversations.',
                          possible_solution:
                            'There was an error with your payment method. Please add a new payment method to the account.',
                        },
                        {
                          error_code: 141014,
                          error_description: 'The WABA is banned.',
                          possible_solution:
                            'Please visit Business Support Home for more details (https://business.facebook.com/accountquality) on how to appeal the ban.',
                        },
                      ],
                      id: 'waba-1',
                    },
                    {
                      can_send_message: 'LIMITED',
                      entity_type: 'BUSINESS',
                      errors: [
                        {
                          error_code: 141010,
                          error_description: 'The Business has not passed business verification.',
                          possible_solution:
                            'Visit business settings and start or resolve the business verification request.',
                        },
                      ],
                      id: 'business-1',
                    },
                    { can_send_message: 'AVAILABLE', entity_type: 'APP', id: 'app-1' },
                  ],
                ],
              }),
            ),
          }),
        ),
        id: v.pipe(v.string(), v.metadata({ examples: ['flow-1'] })),
        json_version: v.pipe(v.string(), v.metadata({ examples: ['2.1'] })),
        metric: v.partial(
          v.object({
            data_points: v.pipe(
              v.array(
                v.partial(
                  v.object({
                    data: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            key: v.pipe(v.string(), v.metadata({ examples: ['value'] })),
                            value: v.pipe(v.number(), v.metadata({ examples: [138] })),
                          }),
                        ),
                      ),
                      v.metadata({ examples: [[{ key: 'value', value: 138 }]] }),
                    ),
                    timestamp: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['2024-01-28T08:00:00+0000'] }),
                    ),
                  }),
                ),
              ),
              v.metadata({
                examples: [
                  [
                    { data: [{ key: 'value', value: 138 }], timestamp: '2024-01-28T08:00:00+0000' },
                    { data: [{ key: 'value', value: 361 }], timestamp: '2024-01-29T08:00:00+0000' },
                  ],
                ],
              }),
            ),
            granularity: v.pipe(v.string(), v.metadata({ examples: ['DAY'] })),
            name: v.pipe(v.string(), v.metadata({ examples: ['ENDPOINT_REQUEST_COUNT'] })),
          }),
        ),
        name: v.pipe(v.string(), v.metadata({ examples: ['my first flow'] })),
        preview: v.partial(
          v.object({
            expires_at: v.pipe(v.string(), v.metadata({ examples: ['2023-05-21T11:18:09+0000'] })),
            preview_url: v.pipe(
              v.string(),
              v.metadata({
                examples: [
                  'https://business.facebook.com/wa/manage/flows/55000..../preview/?token=b9d6.....',
                ],
              }),
            ),
          }),
        ),
        status: v.pipe(v.string(), v.metadata({ examples: ['DRAFT'] })),
        validation_errors: v.pipe(v.array(v.any()), v.metadata({ examples: [[]] })),
        whatsapp_business_account: v.partial(
          v.object({
            business_type: v.pipe(v.string(), v.metadata({ examples: ['ent'] })),
            id: v.pipe(v.string(), v.metadata({ examples: ['waba-1'] })),
            message_template_namespace: v.pipe(
              v.string(),
              v.metadata({ examples: ['namespace-1'] }),
            ),
            name: v.pipe(v.string(), v.metadata({ examples: ['My Awesome WABA'] })),
            timezone_id: v.pipe(v.string(), v.metadata({ examples: ['54'] })),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionFlowID = os
  .route({
    method: 'POST',
    path: '/{Version}/{Flow-ID}',
    tags: ['Flows', 'Update Flow'],
    summary: 'Update Flow Metadata',
    description: 'Update Flow Metadata',
    successDescription: 'Update Flow Metadata',
  })
  .input(v.object({ Version: v.string(), 'Flow-ID': v.string() }))
  .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVersionFlowID = os
  .route({
    method: 'DELETE',
    path: '/{Version}/{Flow-ID}',
    tags: ['Flows', 'Update Flow'],
    summary: 'Delete Flow',
    description:
      'Deletes the flow entirely. This action is not reversible. Only a DRAFT flow can be deleted.',
    successDescription: 'Delete Flow',
  })
  .input(v.object({ Version: v.string(), 'Flow-ID': v.string() }))
  .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionFlowIDAssets = os
  .route({
    method: 'GET',
    path: '/{Version}/{Flow-ID}/assets',
    tags: ['Flows', 'Update Flow'],
    summary: 'List Assets (Get Flow JSON URL)',
    description:
      'Returns all assets attached to the flow. Currently only FLOW_JSON asset is supported',
    successDescription: 'List Assets',
  })
  .input(v.object({ Version: v.string(), 'Flow-ID': v.string() }))
  .output(
    v.partial(
      v.object({
        data: v.pipe(
          v.array(
            v.partial(
              v.object({
                asset_type: v.pipe(v.string(), v.metadata({ examples: ['FLOW_JSON'] })),
                download_url: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: ['https://scontent.xx.fbcdn.net/m1/v/t0.57323-24/An_Hq0jnfJ...'],
                  }),
                ),
                name: v.pipe(v.string(), v.metadata({ examples: ['flow.json'] })),
              }),
            ),
          ),
          v.metadata({
            examples: [
              [
                {
                  asset_type: 'FLOW_JSON',
                  download_url: 'https://scontent.xx.fbcdn.net/m1/v/t0.57323-24/An_Hq0jnfJ...',
                  name: 'flow.json',
                },
              ],
            ],
          }),
        ),
        paging: v.partial(
          v.object({
            cursors: v.partial(
              v.object({
                after: v.pipe(v.string(), v.metadata({ examples: ['QVFIU...'] })),
                before: v.pipe(v.string(), v.metadata({ examples: ['QVFIU...'] })),
              }),
            ),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionFlowIDAssets = os
  .route({
    method: 'POST',
    path: '/{Version}/{Flow-ID}/assets',
    tags: ['Flows', 'Update Flow'],
    summary: 'Update Flow JSON',
    description:
      'Used to upload a flow JSON file with the flow content. Refer to flow JSON documentation here [https://developers.facebook.com/docs/whatsapp/flows/reference/flowjson](https://developers.facebook.com/docs/whatsapp/flows/reference/flowjson)\n\nThe file must be attached as from data. The response will include any validation errors in the JSON file',
    successDescription: 'Upload Flow JSON Asset',
  })
  .input(v.object({ Version: v.string(), 'Flow-ID': v.string() }))
  .output(
    v.partial(
      v.object({
        success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        validation_errors: v.pipe(
          v.array(
            v.partial(
              v.object({
                column_end: v.pipe(v.number(), v.metadata({ examples: [30] })),
                column_start: v.pipe(v.number(), v.metadata({ examples: [17] })),
                error: v.pipe(v.string(), v.metadata({ examples: ['INVALID_PROPERTY'] })),
                error_type: v.pipe(v.string(), v.metadata({ examples: ['JSON_SCHEMA_ERROR'] })),
                line_end: v.pipe(v.number(), v.metadata({ examples: [46] })),
                line_start: v.pipe(v.number(), v.metadata({ examples: [46] })),
                message: v.pipe(
                  v.string(),
                  v.metadata({
                    examples: [
                      'The property "initial-text" cannot be specified at "$root/screens/0/layout/children/2/children/0".',
                    ],
                  }),
                ),
              }),
            ),
          ),
          v.metadata({
            examples: [
              [
                {
                  column_end: 30,
                  column_start: 17,
                  error: 'INVALID_PROPERTY',
                  error_type: 'JSON_SCHEMA_ERROR',
                  line_end: 46,
                  line_start: 46,
                  message:
                    'The property "initial-text" cannot be specified at "$root/screens/0/layout/children/2/children/0".',
                },
              ],
            ],
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionFlowIDPublish = os
  .route({
    method: 'POST',
    path: '/{Version}/{Flow-ID}/publish',
    tags: ['Flows', 'Update Flow'],
    summary: 'Publish Flow',
    description:
      'Updates the status of the flow as "PUBLISHED". This action is not reversible. The flow and its assets become immutable once published. To update the flow, you must create a new flow and specify the previous flow id as the \\`clone_flow_id\\` parameter',
    successDescription: 'Publish Flow',
  })
  .input(v.object({ Version: v.string(), 'Flow-ID': v.string() }))
  .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionFlowIDDeprecate = os
  .route({
    method: 'POST',
    path: '/{Version}/{Flow-ID}/deprecate',
    tags: ['Flows', 'Update Flow'],
    summary: 'Deprecate Flow',
    description:
      'Updates the status of the flow as "DEPRECATED". This action is not reversible. Only a published flow can be deprecated to prevent sending or opening it.',
    successDescription: 'Deprecate Flow',
  })
  .input(v.object({ Version: v.string(), 'Flow-ID': v.string() }))
  .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionWABAIDInProgressOnbehalfRequest = os
  .route({
    method: 'GET',
    path: '/{Version}/{WABA-ID}/in_progress_onbehalf_request',
    tags: ['WhatsApp Business Account On-Behalf Requests'],
    summary: 'Get In-Progress On-Behalf Requests',
    description:
      "Retrieve a list of in-progress on-behalf requests for the specified WhatsApp Business Account.\nThese requests represent pending business relationship requests that have been sent from\nthis WhatsApp Business Account to other businesses and are awaiting approval.\n\n\n**Use Cases:**\n- Monitor pending on-behalf requests sent from your WhatsApp Business Account\n- Track business partnership request status and workflow\n- Retrieve details about requesting and receiving businesses for pending requests\n- Manage business relationship approval processes\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Pagination:**\nThis endpoint supports cursor-based pagination. Use the 'after' and 'before' parameters\nto navigate through large result sets. The response includes pagination URLs for convenience.\n",
    successDescription: 'Successfully retrieved in-progress on-behalf requests',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      fields: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
    }),
  )
  .output(InProgressOnBehalfRequestResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionOBOMobilityIntentID = os
  .route({
    method: 'GET',
    path: '/{Version}/{OBO-Mobility-Intent-ID}',
    tags: ['OBO Mobility Intent'],
    summary: 'Get OBO Mobility Intent Details',
    description:
      'Retrieve details for a specific OBO Mobility Intent Node. This endpoint provides\ncomprehensive information about the mobility intent, including current status,\nassociated WABA and solution details, and operation history.\n\n\n**Use Cases:**\n- Monitor status of ongoing mobility operations\n- Retrieve mobility intent configuration details\n- Audit mobility operation progress\n- Verify operation parameters and settings\n\n\n**Response Fields:**\nThe response includes the complete OBO Mobility Intent Node with all available\nfields including id, waba, solution, status, and timestamps.\n',
    successDescription: 'Successfully retrieved OBO mobility intent details',
  })
  .input(
    v.object({
      Version: v.string(),
      'OBO-Mobility-Intent-ID': v.string(),
      fields: v.optional(v.string()),
    }),
  )
  .output(OBOMobilityIntentNodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionWABAIDOboMobilityIntent = os
  .route({
    method: 'POST',
    path: '/{Version}/{WABA-ID}/obo_mobility_intent',
    tags: ['OBO Mobility Intent'],
    summary: 'Create OBO Mobility Intent',
    description:
      'Create a new On-Behalf-Of mobility intent for a WhatsApp Business Account.\nThis endpoint allows authorized solution providers to initiate mobility operations\non behalf of business accounts, facilitating transfers and handovers between\ndifferent solution providers.\n\n\n**Use Cases:**\n- Initiate account mobility process between solution providers\n- Request handover of account management\n- Schedule mobility operations for future execution\n- Coordinate multi-partner solution transitions\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Mobility Process:**\n1. Create mobility intent with appropriate intent type\n2. System validates mobility eligibility and permissions\n3. Intent enters PENDING status awaiting approvals\n4. Partner notifications and approval workflows are triggered\n5. Upon approval, mobility operation is scheduled or executed\n6. Status updates are provided throughout the process\n',
    successDescription: 'Successfully created OBO mobility intent',
  })
  .input(
    v.object({
      Version: v.string(),
      'WABA-ID': v.string(),
      solution_id: v.pipe(
        v.string(),
        v.description('Unique identifier for the WhatsApp Business Solution'),
        v.metadata({ examples: ['2345678901234567'] }),
      ),
      intent_type: MobilityIntentTypeSchema,
      target_solution_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Target solution ID for mobility operations (required for transfers)'),
          v.metadata({ examples: ['3456789012345678'] }),
        ),
      ),
      mobility_reason: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(500)),
          v.description('Reason for the mobility intent'),
          v.metadata({ examples: ['Transferring account management to new solution provider'] }),
        ),
      ),
      scheduled_execution_time: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Scheduled time for mobility execution (ISO 8601 format)'),
          v.metadata({ examples: ['2024-12-01T10:00:00Z'] }),
        ),
      ),
      metadata: v.optional(
        v.pipe(
          v.any(),
          v.description('Additional metadata for the mobility operation'),
          v.metadata({
            examples: [
              {
                partner_approval_id: 'approval_123456',
                business_justification: 'Business restructuring',
              },
            ],
          }),
        ),
      ),
    }),
  )
  .output(OBOMobilityIntentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionWABAIDPhoneNumbers = os
  .route({
    method: 'GET',
    path: '/{Version}/{WABA-ID}/phone_numbers',
    tags: ['Phone Number Management'],
    summary: 'Get WhatsApp Business Account Phone Numbers',
    description:
      'Retrieve all phone numbers associated with a WhatsApp Business Account, including their\nstatus, verification details, and configuration information.\n\n**Use Cases:**\n- List all phone numbers in a WhatsApp Business Account\n- Monitor phone number status and verification progress\n- Check phone number quality ratings and messaging limits\n- Retrieve phone number configuration details\n\n**Filtering:**\nYou can filter results using the `filtering` parameter with JSON-encoded filter conditions.\nSupported filters include account_mode, messaging_limit_tier, and is_official_business_account.\n\n**Sorting:**\nResults can be sorted by creation_time or last_onboarded_time in ascending or descending order.\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Caching:**\nPhone number data can be cached for short periods, but status information may change\nfrequently. Implement appropriate cache invalidation strategies.\n',
    successDescription: 'Successfully retrieved WhatsApp Business Account phone numbers',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      fields: v.optional(v.string()),
      filtering: v.optional(v.string()),
      sort: v.optional(
        v.picklist([
          'creation_time.asc',
          'creation_time.desc',
          'last_onboarded_time.asc',
          'last_onboarded_time.desc',
        ]),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
    }),
  )
  .output(WhatsAppBusinessAccountPhoneNumbersConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionWABAIDPhoneNumbers = os
  .route({
    method: 'POST',
    path: '/{Version}/{WABA-ID}/phone_numbers',
    tags: ['Phone Number Management'],
    summary: 'Create WhatsApp Business Account Phone Number',
    description:
      'Create a new phone number registration within a WhatsApp Business Account. This endpoint\ninitiates the phone number onboarding process, including verification and business name approval.\n\n**Use Cases:**\n- Add new phone numbers to a WhatsApp Business Account\n- Migrate phone numbers from on-premises to Cloud API\n- Register pre-verified phone numbers for BSP scenarios\n- Initiate phone number verification and business name approval process\n\n**Prerequisites:**\n- WhatsApp Business Account must have available phone number slots\n- Phone number must not be already registered with WhatsApp Business\n- Business must meet WhatsApp Business API requirements\n- Appropriate permissions and app review completion\n\n**Process Flow:**\n1. Submit phone number and business name for registration\n2. Phone number verification code will be sent (if not pre-verified)\n3. Business name will be submitted for review\n4. Monitor status through GET endpoint until approval\n\n**Rate Limiting:**\nPhone number creation is subject to strict rate limits to prevent abuse.\nStandard Graph API rate limits also apply.\n\n**Migration Support:**\nSet migrate_phone_number=true when migrating from on-premises API to Cloud API.\nAdditional validation and migration-specific logic will be applied.\n',
    successDescription: 'Successfully created phone number registration',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      phone_number: v.pipe(
        v.pipe(v.string(), v.regex(/^[1-9][0-9]{6,14}$/)),
        v.description('Phone number in E.164 format without the + prefix'),
        v.metadata({ examples: ['16315551000'] }),
      ),
      verified_name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(75)),
        v.description('Business name to be verified for this phone number'),
        v.metadata({ examples: ['My Business Name'] }),
      ),
      cc: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]{1,3}$/)),
          v.description('Country code for the phone number'),
          v.metadata({ examples: ['1'] }),
        ),
      ),
      migrate_phone_number: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether this is a phone number migration from on-premises'),
        ),
      ),
      preverified_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Pre-verified phone number ID for BSP scenarios'),
          v.metadata({ examples: ['preverified_12345'] }),
        ),
      ),
    }),
  )
  .output(PhoneNumberCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionWABAIDSchedules = os
  .route({
    method: 'GET',
    path: '/{Version}/{WABA-ID}/schedules',
    tags: ['Schedule Management'],
    summary: 'Get WhatsApp Business Account Schedules',
    description:
      'Retrieve all schedules associated with a WhatsApp Business Account, including their\nconfiguration, status, and execution details.\n\n**Use Cases:**\n- List all schedules in a WhatsApp Business Account\n- Monitor schedule status and performance\n- Check schedule configuration and timing details\n- Retrieve schedule execution history and metrics\n\n**Filtering:**\nYou can filter results using the `filtering` parameter with JSON-encoded filter conditions.\nSupported filters include status, schedule_type, and is_active.\n\n**Sorting:**\nResults can be sorted by created_time or updated_time in ascending or descending order.\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Caching:**\nSchedule data can be cached for short periods, but status information may change\nfrequently. Implement appropriate cache invalidation strategies.\n',
    successDescription: 'Successfully retrieved WhatsApp Business Account schedules',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      fields: v.optional(v.string()),
      filtering: v.optional(v.string()),
      sort: v.optional(
        v.picklist([
          'created_time.asc',
          'created_time.desc',
          'updated_time.asc',
          'updated_time.desc',
        ]),
      ),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
    }),
  )
  .output(WhatsAppBusinessAccountSchedulesConnectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionWABAIDSchedules = os
  .route({
    method: 'POST',
    path: '/{Version}/{WABA-ID}/schedules',
    tags: ['Schedule Management'],
    summary: 'Create WhatsApp Business Account Schedule',
    description:
      'Create a new schedule configuration within a WhatsApp Business Account. This endpoint\nallows businesses to set up automated scheduling for various operations such as business hours,\nautomated responses, and maintenance windows.\n\n**Use Cases:**\n- Create business hours schedules for automated responses\n- Set up maintenance windows for system operations\n- Configure automated message campaigns with timing\n- Establish recurring schedule patterns for business operations\n\n**Prerequisites:**\n- WhatsApp Business Account must have scheduling feature enabled\n- Appropriate permissions for schedule management\n- Valid timezone and time format specifications\n- Business must meet WhatsApp Business API requirements\n\n**Process Flow:**\n1. Submit schedule configuration with timing and recurrence details\n2. System validates schedule parameters and conflicts\n3. Schedule is created and activated based on is_active flag\n4. Monitor schedule status through GET endpoint\n\n**Rate Limiting:**\nSchedule creation is subject to rate limits to prevent abuse.\nStandard Graph API rate limits also apply.\n\n**Validation:**\n- Start time must be before end time\n- Timezone must be valid IANA timezone identifier\n- Days of week must be valid if specified\n- Recurrence pattern must be consistent with schedule type\n',
    successDescription: 'Successfully created schedule',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      name: v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
        v.description('Human-readable name for the schedule'),
        v.metadata({ examples: ['Business Hours Schedule'] }),
      ),
      schedule_type: WhatsAppScheduleTypeSchema,
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(500)),
          v.description('Optional description of the schedule purpose'),
          v.metadata({ examples: ['Automated responses during business hours'] }),
        ),
      ),
      start_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
          ),
        ),
        v.description('Schedule start time in HH:MM format'),
        v.metadata({ examples: ['09:00'] }),
      ),
      end_time: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
          ),
        ),
        v.description('Schedule end time in HH:MM format'),
        v.metadata({ examples: ['17:00'] }),
      ),
      timezone: v.optional(
        v.pipe(
          v.optional(v.string(), 'UTC'),
          v.description('Timezone identifier for the schedule'),
          v.metadata({ examples: ['America/New_York'] }),
        ),
      ),
      days_of_week: v.optional(
        v.pipe(
          v.array(DayOfWeekSchema),
          v.description('Days of the week when the schedule is active'),
          v.metadata({ examples: [['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY']] }),
        ),
      ),
      is_active: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether the schedule should be active upon creation'),
        ),
      ),
      recurrence_pattern: v.optional(RecurrencePatternSchema),
    }),
  )
  .output(ScheduleCreateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionWABAIDSetOboMobilityIntent = os
  .route({
    method: 'POST',
    path: '/{Version}/{WABA-ID}/set_obo_mobility_intent',
    tags: ['OBO Mobility Intent'],
    summary: 'Set OBO Mobility Intent',
    description:
      'Set On-Behalf-Of (OBO) mobility intent for a Multi-Partner Solution associated with\na WhatsApp Business Account. This endpoint enables solution providers to establish\nOBO relationships for managing client WhatsApp Business Accounts.\n\n\n**Use Cases:**\n- Enable solution provider management of client WABA operations\n- Establish OBO relationships for business messaging solutions\n- Configure cross-platform mobility for WhatsApp Business messaging\n- Set up solution provider access to client accounts\n- Manage client onboarding for solution provider services\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nOBO mobility intent settings are cached for performance. Changes may take a few minutes\nto propagate across all systems. Implement appropriate cache invalidation strategies.\n',
    successDescription: 'Successfully set OBO mobility intent',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      waba_id: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        v.description('WhatsApp Business Account ID for which to set OBO mobility intent'),
        v.metadata({ examples: ['1234567890123456'] }),
      ),
      solution_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+$/)),
          v.description('Unique identifier for the Multi-Partner Solution'),
          v.metadata({ examples: ['2345678901234567'] }),
        ),
      ),
      app_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+$/)),
          v.description('Application ID requesting OBO mobility intent'),
          v.metadata({ examples: ['3456789012345678'] }),
        ),
      ),
      actor_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+$/)),
          v.description('Actor ID performing the OBO mobility intent operation'),
          v.metadata({ examples: ['4567890123456789'] }),
        ),
      ),
      client_mutation_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(255)),
          v.description('Client-provided mutation identifier for request tracking'),
          v.metadata({ examples: ['obo_mobility_intent_mutation_123'] }),
        ),
      ),
    }),
  )
  .output(SetOBOMobilityIntentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionWABAIDSetSolutionMigrationIntent = os
  .route({
    method: 'POST',
    path: '/{Version}/{WABA-ID}/set_solution_migration_intent',
    tags: ['Solution Migration'],
    summary: 'Set Solution Migration Intent',
    description:
      'Set migration intent for a Multi-Partner Solution associated with a WhatsApp Business Account.\nThis endpoint allows solution partners to initiate, schedule, confirm, or cancel migration\nprocesses for their solutions.\n\n\n**Use Cases:**\n- Initiate migration process for solution transitions\n- Schedule migration for a specific time\n- Confirm pending migration requests\n- Cancel previously set migration intents\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Migration Process:**\n1. Set migration intent with INITIATE_MIGRATION\n2. System validates migration eligibility\n3. Migration intent enters PENDING status\n4. Partner can schedule or confirm migration\n5. Migration executes at scheduled time or immediately upon confirmation\n',
    successDescription: 'Successfully set solution migration intent',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      solution_id: v.pipe(
        v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        v.description('Unique identifier for the Multi-Partner Solution'),
        v.metadata({ examples: ['1234567890123456'] }),
      ),
      migration_intent: SolutionMigrationIntentSchema,
      target_solution_id: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[0-9]+$/)),
          v.description(
            'Target solution ID for migration (required for certain migration intents)',
          ),
          v.metadata({ examples: ['2345678901234567'] }),
        ),
      ),
      migration_reason: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(500)),
          v.description('Reason for the migration intent'),
          v.metadata({ examples: ['Migrating to new solution provider for enhanced features'] }),
        ),
      ),
      scheduled_migration_time: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Scheduled time for migration execution (ISO 8601 format)'),
          v.metadata({ examples: ['2024-12-01T10:00:00Z'] }),
        ),
      ),
    }),
  )
  .output(SetSolutionMigrationIntentResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionWABAIDSolutions = os
  .route({
    method: 'GET',
    path: '/{Version}/{WABA-ID}/solutions',
    tags: ['Multi-Partner Solutions'],
    summary: 'List Multi-Partner Solutions for WABA',
    description:
      'Retrieve a paginated list of Multi-Partner Solutions associated with the specified\nWhatsApp Business Account. This endpoint supports field selection and cursor-based\npagination for efficient data retrieval.\n\n\n**Use Cases:**\n- Discover available Multi-Partner Solutions for business onboarding\n- Monitor solution status and availability across your WABA\n- Retrieve solution ownership and permission details\n- Filter solutions by specific fields or status requirements\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nSolution listings can be cached for short periods, but status information may change\nfrequently during transitions. Implement appropriate cache invalidation strategies.\n\n\n**Pagination:**\nThis endpoint supports cursor-based pagination using `limit`, `after`, and `before`\nparameters. Use the `paging` object in responses to navigate through result sets.\n',
    successDescription: 'Successfully retrieved Multi-Partner Solutions list',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      fields: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
    }),
  )
  .output(SolutionsListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionWABAIDSubscribedApps = os
  .route({
    method: 'GET',
    path: '/{Version}/{WABA-ID}/subscribed_apps',
    tags: ['Webhook Subscriptions'],
    summary: 'Get All Subscriptions for a WABA',
    description:
      'Retrieve a list of all applications currently subscribed to webhook events\nfor the specified WhatsApp Business Account.\n\n\n**Use Cases:**\n- Monitor which apps are subscribed to WABA webhook events\n- Audit subscription configurations and permissions\n- Verify subscription status before making changes\n- Retrieve subscription details for troubleshooting\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nSubscription data can be cached for short periods, but may change when apps\nsubscribe or unsubscribe. Implement appropriate cache invalidation strategies.\n',
    successDescription: 'Successfully retrieved list of subscribed applications',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      fields: v.optional(v.string()),
    }),
  )
  .output(SubscribedAppsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionWABAIDSubscribedApps = os
  .route({
    method: 'POST',
    path: '/{Version}/{WABA-ID}/subscribed_apps',
    tags: ['Webhook Subscriptions'],
    summary: 'Subscribe to WABA Webhooks',
    description:
      'Subscribe your application to webhook events for the specified WhatsApp Business Account.\nThis enables your app to receive real-time notifications for events such as message\ndeliveries, status updates, and other WABA activities.\n\n\n**Use Cases:**\n- Enable webhook notifications for your app\n- Configure custom callback URLs for webhook delivery\n- Set up webhook verification tokens for security\n- Override default app webhook settings for specific WABAs\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Subscription operations may have additional\nthrottling to prevent abuse.\n\n\n**Security:**\nAlways use HTTPS endpoints for webhook callbacks. Verify webhook authenticity\nusing the provided verification tokens and signature validation.\n',
    successDescription: 'Successfully subscribed to WABA webhooks',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      override_callback_uri: v.optional(
        v.pipe(
          v.string(),
          v.description('Custom webhook callback URL to override app default'),
          v.metadata({ examples: ['https://your-webhook-endpoint.com/webhook'] }),
        ),
      ),
      verify_token: v.optional(
        v.pipe(
          v.string(),
          v.description('Verification token for webhook security'),
          v.metadata({ examples: ['YOUR_VERIFY_TOKEN_PLACEHOLDER'] }),
        ),
      ),
    }),
  )
  .output(SubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVersionWABAIDSubscribedApps = os
  .route({
    method: 'DELETE',
    path: '/{Version}/{WABA-ID}/subscribed_apps',
    tags: ['Webhook Subscriptions'],
    summary: 'Unsubscribe from WABA Webhooks',
    description:
      'Unsubscribe your application from webhook events for the specified WhatsApp Business Account.\nThis will stop your app from receiving webhook notifications for this WABA.\n\n\n**Use Cases:**\n- Disable webhook notifications when no longer needed\n- Clean up subscriptions during app decommissioning\n- Temporarily disable webhooks for maintenance\n- Remove subscriptions for WABAs no longer managed by your app\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Unsubscription operations are typically\nprocessed immediately.\n\n\n**Important:**\nUnsubscribing will immediately stop all webhook deliveries for this WABA.\nEnsure your application can handle the cessation of webhook events gracefully.\n',
    successDescription: 'Successfully unsubscribed from WABA webhooks',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
    }),
  )
  .output(SubscriptionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionTEMPLATEID = os
  .route({
    method: 'GET',
    path: '/{Version}/{TEMPLATE_ID}',
    tags: ['Templates'],
    summary: 'Get template by ID (default fields)',
    description:
      '- Guide: [Message Templates](https://developers.facebook.com/docs/business-messaging/whatsapp/templates/overview)\n- Guide: [How To Monitor Quality Signals](https://developers.facebook.com/docs/whatsapp/guides/how-to-monitor-quality-signals)\n- Endpoint reference: [WhatsApp Message Template](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-hsm/)',
    successDescription: 'Example response',
  })
  .input(v.object({ Version: v.string(), TEMPLATE_ID: v.string() }))
  .output(
    v.partial(
      v.object({
        category: v.pipe(v.string(), v.metadata({ examples: ['MARKETING'] })),
        components: v.pipe(
          v.array(
            v.partial(
              v.object({
                buttons: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        text: v.pipe(v.string(), v.metadata({ examples: ['Stop promotions'] })),
                        type: v.pipe(v.string(), v.metadata({ examples: ['QUICK_REPLY'] })),
                      }),
                    ),
                  ),
                  v.metadata({ examples: [[{ text: 'Stop promotions', type: 'QUICK_REPLY' }]] }),
                ),
                example: v.partial(
                  v.object({
                    body_text: v.pipe(
                      v.array(
                        v.pipe(
                          v.array(v.pipe(v.string(), v.metadata({ examples: ['Mark'] }))),
                          v.metadata({ examples: [['Mark', 'FALL25']] }),
                        ),
                      ),
                      v.metadata({ examples: [[['Mark', 'FALL25']]] }),
                    ),
                  }),
                ),
                format: v.pipe(v.string(), v.metadata({ examples: ['TEXT'] })),
                text: v.pipe(v.string(), v.metadata({ examples: ['Fall Sale'] })),
                type: v.pipe(v.string(), v.metadata({ examples: ['HEADER'] })),
              }),
            ),
          ),
          v.metadata({
            examples: [
              [
                { format: 'TEXT', text: 'Fall Sale', type: 'HEADER' },
                {
                  example: { body_text: [['Mark', 'FALL25']] },
                  text: 'Hi {{1}}, our Fall Sale is on! Use promo code {{2}} Get an extra 25% off every order above $350!',
                  type: 'BODY',
                },
                { text: 'Not interested in any of our sales? Tap Stop Promotions', type: 'FOOTER' },
                { buttons: [{ text: 'Stop promotions', type: 'QUICK_REPLY' }], type: 'BUTTONS' },
              ],
            ],
          }),
        ),
        id: v.pipe(v.string(), v.metadata({ examples: ['920070352646140'] })),
        language: v.pipe(v.string(), v.metadata({ examples: ['en_US'] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['2023_april_promo'] })),
        status: v.pipe(v.string(), v.metadata({ examples: ['APPROVED'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionTEMPLATEID = os
  .route({
    method: 'POST',
    path: '/{Version}/{TEMPLATE_ID}',
    tags: ['Templates'],
    summary: 'Edit template',
    description:
      '- Guide: [Message Templates](https://developers.facebook.com/docs/business-messaging/whatsapp/templates/overview)\n- Guide: [How To Monitor Quality Signals](https://developers.facebook.com/docs/whatsapp/guides/how-to-monitor-quality-signals)\n- Endpoint reference: [WhatsApp Message Template](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-hsm/)',
    successDescription: 'Example response',
  })
  .input(
    v.object({
      Version: v.string(),
      TEMPLATE_ID: v.string(),
      category: v.optional(v.pipe(v.string(), v.metadata({ examples: ['MARKETING'] }))),
      components: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                buttons: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        text: v.pipe(v.string(), v.metadata({ examples: ['Stop promotions'] })),
                        type: v.pipe(v.string(), v.metadata({ examples: ['QUICK_REPLY'] })),
                      }),
                    ),
                  ),
                  v.metadata({ examples: [[{ text: 'Stop promotions', type: 'QUICK_REPLY' }]] }),
                ),
                example: v.partial(
                  v.object({
                    body_text: v.pipe(
                      v.array(
                        v.pipe(
                          v.array(v.pipe(v.string(), v.metadata({ examples: ['Mark'] }))),
                          v.metadata({ examples: [['Mark', 'FALL25']] }),
                        ),
                      ),
                      v.metadata({ examples: [[['Mark', 'FALL25']]] }),
                    ),
                  }),
                ),
                format: v.pipe(v.string(), v.metadata({ examples: ['TEXT'] })),
                text: v.pipe(v.string(), v.metadata({ examples: ['Fall Sale'] })),
                type: v.pipe(v.string(), v.metadata({ examples: ['HEADER'] })),
              }),
            ),
          ),
          v.metadata({
            examples: [
              [
                { format: 'TEXT', text: 'Fall Sale', type: 'HEADER' },
                {
                  example: { body_text: [['Mark', 'FALL25']] },
                  text: 'Hi {{1}}, our Fall Sale is on! Use promo code {{2}} Get an extra 25% off every order above $350!',
                  type: 'BODY',
                },
                { text: 'Not interested in any of our sales? Tap Stop Promotions', type: 'FOOTER' },
                { buttons: [{ text: 'Stop promotions', type: 'QUICK_REPLY' }], type: 'BUTTONS' },
              ],
            ],
          }),
        ),
      ),
      language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en_US'] }))),
      name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['2023_april_promo'] }))),
    }),
  )
  .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionWABAIDMessageTemplates = os
  .route({
    method: 'GET',
    path: '/{Version}/{WABA-ID}/message_templates',
    tags: ['Templates'],
    summary: 'Get template by name (default fields)',
    description:
      '- Guide: [Message Templates](https://developers.facebook.com/docs/business-messaging/whatsapp/templates/overview)\n- Guide: [How To Monitor Quality Signals](https://developers.facebook.com/docs/whatsapp/guides/how-to-monitor-quality-signals)\n- Endpoint reference: [WhatsApp Business Account > Message Templates](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account/message_templates/)',
    successDescription: 'Example response / Example response',
  })
  .input(
    v.object({
      Version: v.string(),
      'WABA-ID': v.string(),
      name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['<TEMPLATE_NAME>'] }))),
    }),
  )
  .output(
    v.partial(
      v.object({
        data: v.pipe(
          v.array(
            v.partial(
              v.object({
                category: v.pipe(v.string(), v.metadata({ examples: ['MARKETING'] })),
                components: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        buttons: v.pipe(
                          v.array(
                            v.partial(
                              v.object({
                                text: v.pipe(
                                  v.string(),
                                  v.metadata({ examples: ['Stop promotions'] }),
                                ),
                                type: v.pipe(v.string(), v.metadata({ examples: ['QUICK_REPLY'] })),
                              }),
                            ),
                          ),
                          v.metadata({
                            examples: [[{ text: 'Stop promotions', type: 'QUICK_REPLY' }]],
                          }),
                        ),
                        example: v.partial(
                          v.object({
                            body_text: v.pipe(
                              v.array(
                                v.pipe(
                                  v.array(v.pipe(v.string(), v.metadata({ examples: ['Mark'] }))),
                                  v.metadata({ examples: [['Mark', 'FALL25']] }),
                                ),
                              ),
                              v.metadata({ examples: [[['Mark', 'FALL25']]] }),
                            ),
                          }),
                        ),
                        format: v.pipe(v.string(), v.metadata({ examples: ['TEXT'] })),
                        text: v.pipe(v.string(), v.metadata({ examples: ['Fall Sale'] })),
                        type: v.pipe(v.string(), v.metadata({ examples: ['HEADER'] })),
                      }),
                    ),
                  ),
                  v.metadata({
                    examples: [
                      [
                        { format: 'TEXT', text: 'Fall Sale', type: 'HEADER' },
                        {
                          example: { body_text: [['Mark', 'FALL25']] },
                          text: 'Hi {{1}}, our Fall Sale is on! Use promo code {{2}} Get an extra 25% off every order above $350!',
                          type: 'BODY',
                        },
                        {
                          text: 'Not interested in any of our sales? Tap Stop Promotions',
                          type: 'FOOTER',
                        },
                        {
                          buttons: [{ text: 'Stop promotions', type: 'QUICK_REPLY' }],
                          type: 'BUTTONS',
                        },
                      ],
                    ],
                  }),
                ),
                id: v.pipe(v.string(), v.metadata({ examples: ['920070352646140'] })),
                language: v.pipe(v.string(), v.metadata({ examples: ['en_US'] })),
                name: v.pipe(v.string(), v.metadata({ examples: ['2023_april_promo'] })),
                status: v.pipe(v.string(), v.metadata({ examples: ['REJECTED'] })),
              }),
            ),
          ),
          v.metadata({
            examples: [
              [
                {
                  category: 'MARKETING',
                  components: [
                    { format: 'TEXT', text: 'Fall Sale', type: 'HEADER' },
                    {
                      example: { body_text: [['Mark', 'FALL25']] },
                      text: 'Hi {{1}}, our Fall Sale is on! Use promo code {{2}} Get an extra 25% off every order above $350!',
                      type: 'BODY',
                    },
                    {
                      text: 'Not interested in any of our sales? Tap Stop Promotions',
                      type: 'FOOTER',
                    },
                    {
                      buttons: [{ text: 'Stop promotions', type: 'QUICK_REPLY' }],
                      type: 'BUTTONS',
                    },
                  ],
                  id: '920070352646140',
                  language: 'en_US',
                  name: '2023_april_promo',
                  status: 'REJECTED',
                },
              ],
            ],
          }),
        ),
        paging: v.partial(
          v.object({
            cursors: v.partial(
              v.object({
                after: v.pipe(v.string(), v.metadata({ examples: ['MjQZD'] })),
                before: v.pipe(v.string(), v.metadata({ examples: ['MAZDZD'] })),
              }),
            ),
          }),
        ),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionWABAIDMessageTemplates = os
  .route({
    method: 'POST',
    path: '/{Version}/{WABA-ID}/message_templates',
    tags: ['Flows', 'Send Flow'],
    summary: 'Create authentication template w/ OTP copy code button',
    description:
      '- Guide: [Authentication Templates with OTP Buttons](https://developers.facebook.com/docs/business-messaging/whatsapp/templates/authentication-templates/authentication-templates)\n- Guide: [Message Templates](https://developers.facebook.com/docs/business-messaging/whatsapp/templates/overview)\n- Guide: [How To Monitor Quality Signals](https://developers.facebook.com/docs/whatsapp/guides/how-to-monitor-quality-signals)\n- Endpoint reference: [WhatsApp Business Account > Message Templates](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account/message_templates/)',
    successDescription:
      'Example response / Example response / Example response / Example response / Example response / Example response / Example response / Example response / Create Flow Template Message by Name / Create Flow Template Message by Flow JSON / Create Flow Template Message by ID',
  })
  .input(
    v.object({
      Version: v.string(),
      'WABA-ID': v.string(),
      category: v.optional(v.pipe(v.string(), v.metadata({ examples: ['MARKETING'] }))),
      components: v.optional(
        v.pipe(
          v.array(
            v.partial(
              v.object({
                buttons: v.pipe(
                  v.array(
                    v.partial(
                      v.object({
                        flow_action: v.pipe(v.string(), v.metadata({ examples: ['navigate'] })),
                        flow_id: v.pipe(v.string(), v.metadata({ examples: ['{{Flow-ID}}'] })),
                        navigate_screen: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['<SCREEN_ID>'] }),
                        ),
                        text: v.pipe(
                          v.string(),
                          v.metadata({ examples: ['Check out this offer!'] }),
                        ),
                        type: v.pipe(v.string(), v.metadata({ examples: ['FLOW'] })),
                      }),
                    ),
                  ),
                  v.metadata({
                    examples: [
                      [
                        {
                          flow_action: 'navigate',
                          flow_id: '{{Flow-ID}}',
                          navigate_screen: '<SCREEN_ID>',
                          text: 'Check out this offer!',
                          type: 'FLOW',
                        },
                      ],
                    ],
                  }),
                ),
                text: v.pipe(v.string(), v.metadata({ examples: ['Check out this new offer'] })),
                type: v.pipe(v.string(), v.metadata({ examples: ['body'] })),
              }),
            ),
          ),
          v.metadata({
            examples: [
              [
                { text: 'Check out this new offer', type: 'body' },
                {
                  buttons: [
                    {
                      flow_action: 'navigate',
                      flow_id: '{{Flow-ID}}',
                      navigate_screen: '<SCREEN_ID>',
                      text: 'Check out this offer!',
                      type: 'FLOW',
                    },
                  ],
                  type: 'BUTTONS',
                },
              ],
            ],
          }),
        ),
      ),
      language: v.optional(v.pipe(v.string(), v.metadata({ examples: ['en_US'] }))),
      name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['<TEMPLATE_NAME>'] }))),
    }),
  )
  .output(
    v.partial(
      v.object({
        category: v.pipe(v.string(), v.metadata({ examples: ['AUTHENTICATION'] })),
        id: v.pipe(v.string(), v.metadata({ examples: ['1473688840035974'] })),
        status: v.pipe(v.string(), v.metadata({ examples: ['APPROVED'] })),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteVersionWABAIDMessageTemplates = os
  .route({
    method: 'DELETE',
    path: '/{Version}/{WABA-ID}/message_templates',
    tags: ['Templates'],
    summary: 'Delete template by name',
    description:
      '- Guide: [Message Templates](https://developers.facebook.com/docs/business-messaging/whatsapp/templates/overview)\n- Guide: [How To Monitor Quality Signals](https://developers.facebook.com/docs/whatsapp/guides/how-to-monitor-quality-signals)\n- Endpoint reference: [WhatsApp Business Account > Message Templates](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account/message_templates/)',
    successDescription: 'Example response / Example response',
  })
  .input(
    v.object({
      Version: v.string(),
      'WABA-ID': v.string(),
      name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['<TEMPLATE_NAME>'] }))),
      hsm_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['<HSM_ID>'] }))),
    }),
  )
  .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionWABAIDActivities = os
  .route({
    method: 'GET',
    path: '/{Version}/{WABA-ID}/activities',
    tags: ['WhatsApp Business Account Activities'],
    summary: 'Get WhatsApp Business Account Activities',
    description:
      'Retrieve activity logs and audit trails for a WhatsApp Business Account.\nThis endpoint returns a chronological list of activities performed on the account,\nincluding administrative actions, configuration changes, and operational events.\n\n**Use Cases:**\n- Monitor account configuration changes and administrative actions\n- Generate compliance and audit reports for regulatory requirements\n- Track user activities and permission modifications\n- Investigate security incidents and unauthorized access attempts\n- Monitor API usage patterns and operational events\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Caching:**\nActivity data can be cached for short periods, but recent activities may change\nfrequently. Implement appropriate cache invalidation strategies.\n',
    successDescription: 'Successfully retrieved WhatsApp Business Account activities',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      fields: v.optional(v.string()),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
      ),
      after: v.optional(v.string()),
      before: v.optional(v.string()),
      since: v.optional(v.string()),
      until: v.optional(v.string()),
      activity_type: v.optional(v.string()),
    }),
  )
  .output(ActivityListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionWABAID = os
  .route({
    method: 'GET',
    path: '/{Version}/{WABA-ID}',
    tags: ['WhatsApp Business Account'],
    summary: 'Get WhatsApp Business Account Details',
    description:
      'Retrieve comprehensive details about a WhatsApp Business Account, including its\nconfiguration, status, and settings.\n\n**Use Cases:**\n- Retrieve WhatsApp Business Account configuration and details\n- Monitor account status and verification state\n- Check account ownership and business information\n- Validate account state before messaging operations\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n**Caching:**\nAccount details can be cached for moderate periods, but verification status may change.\nImplement appropriate cache invalidation strategies.\n',
    successDescription: 'Successfully retrieved WhatsApp Business Account details',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      fields: v.optional(v.string()),
    }),
  )
  .output(WhatsAppBusinessAccountSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionWABAID = os
  .route({
    method: 'POST',
    path: '/{Version}/{WABA-ID}',
    tags: ['WhatsApp Business Account'],
    summary: 'Update WhatsApp Business Account',
    description:
      'Update configuration and settings for a WhatsApp Business Account.\n\n**Use Cases:**\n- Update WhatsApp Business Account name and configuration\n- Modify account settings and preferences\n- Update business information and verification details\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n',
    successDescription: 'Successfully updated WhatsApp Business Account',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      name: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
          v.description('Updated name for the WhatsApp Business Account'),
          v.metadata({ examples: ['Updated Business Name'] }),
        ),
      ),
      timezone_id: v.optional(
        v.pipe(
          v.string(),
          v.description('Updated timezone identifier for the WhatsApp Business Account'),
          v.metadata({ examples: ['2'] }),
        ),
      ),
    }),
  )
  .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionWABABotID = os
  .route({
    method: 'GET',
    path: '/{Version}/{WABA-Bot-ID}',
    tags: ['WhatsApp Business Bot'],
    summary: 'Get WhatsApp Business Bot Details',
    description:
      'Retrieve comprehensive details about a WhatsApp Business Bot, including its prompts,\ncommands, and welcome message configuration.\n\n\n**Use Cases:**\n- Retrieve bot configuration and automated response settings\n- Monitor available bot commands and their descriptions\n- Check welcome message enablement status\n- Validate bot state before implementing automation\n- Audit bot configuration for business compliance\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nBot details can be cached for moderate periods, but configuration may change\nwhen bot settings are updated. Implement appropriate cache invalidation strategies.\n',
    successDescription: 'Successfully retrieved WhatsApp Business Bot details',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'WABA-Bot-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      fields: v.optional(v.string()),
    }),
  )
  .output(WhatsAppBusinessBotSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getVersionWhatsAppBusinessProfileID = os
  .route({
    method: 'GET',
    path: '/{Version}/{WhatsApp-Business-Profile-ID}',
    tags: ['WhatsApp Business Profiles'],
    summary: 'Get WhatsApp Business Profile Details',
    description:
      'Retrieve comprehensive details about a WhatsApp Business Profile, including business information,\ncontact details, and profile configuration.\n\n\n**Use Cases:**\n- Retrieve business profile information and metadata\n- Verify profile configuration and contact details\n- Check profile status and business information\n- Validate profile state before business operations\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n\n\n**Caching:**\nProfile details can be cached for moderate periods, but business information may change\noccasionally. Implement appropriate cache invalidation strategies.\n',
    successDescription: 'Successfully retrieved WhatsApp Business Profile details',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'WhatsApp-Business-Profile-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      fields: v.optional(v.string()),
    }),
  )
  .output(WhatsAppBusinessProfileNodeSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postVersionWhatsAppBusinessProfileID = os
  .route({
    method: 'POST',
    path: '/{Version}/{WhatsApp-Business-Profile-ID}',
    tags: ['WhatsApp Business Profiles'],
    summary: 'Update WhatsApp Business Profile',
    description:
      'Update the WhatsApp Business Profile information such as business description, email, address,\nand other profile details. This operation corresponds to the GraphWhatsAppBusinessProfilePost functionality.\n\n\n**Use Cases:**\n- Update business profile information and metadata\n- Modify contact details and business description\n- Change business vertical classification\n- Update website URLs and profile picture\n- Maintain current business profile information\n\n\n**Profile Picture Upload:**\nIt is recommended to use the Resumable Upload API to obtain an upload ID, then use this\nupload ID to obtain the picture handle for the `profile_picture_handle` field.\n\n\n**Rate Limiting:**\nStandard Graph API rate limits apply. Use appropriate retry logic with exponential backoff.\n',
    successDescription: 'Successfully updated WhatsApp Business Profile',
  })
  .input(
    v.object({
      Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
      'WhatsApp-Business-Profile-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      messaging_product: v.pipe(
        v.literal('whatsapp'),
        v.description('The messaging service used for the request'),
        v.metadata({ examples: ['whatsapp'] }),
      ),
      about: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(139)),
          v.description("The text to display in business profile's About section"),
          v.metadata({ examples: ['Welcome to our business! We provide excellent service.'] }),
        ),
      ),
      address: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('The address of the business'),
          v.metadata({ examples: ['123 Business Street, City, State 12345'] }),
        ),
      ),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.maxCodePoints(256)),
          v.description('Description of the business'),
          v.metadata({ examples: ['We are a leading provider of quality products and services.'] }),
        ),
      ),
      email: v.optional(
        v.pipe(
          v.pipe(v.string(), v.email(), v.maxCodePoints(128)),
          v.description('The contact email address of the business'),
          v.metadata({ examples: ['contact@business.com'] }),
        ),
      ),
      profile_picture_handle: v.optional(
        v.pipe(
          v.string(),
          v.description('The handle of the profile picture generated from Resumable Upload API'),
          v.metadata({
            examples: [
              '4:VGVzdC5wbmc=:aW1hZ2UvanBlZw==:ARat4Mt-L09JON3f30SmDkdyPSuyBkDDYiB4TFXuXISjdgHoNp2b7j882_9Jzr2tPrdKxi92UygyVzTivJiOvmebMpZ6MIjTik3gTyI3ZCQAgQ:e:1659995302:2022308451254161:636685196:ARZf1ftR5N6-qSLtklU',
            ],
          }),
        ),
      ),
      websites: v.optional(
        v.pipe(
          v.pipe(v.array(v.pipe(v.string(), v.url(), v.maxCodePoints(256))), v.maxLength(2)),
          v.description('URLs associated with the business'),
          v.metadata({
            examples: [['https://www.business.com', 'https://www.facebook.com/business']],
          }),
        ),
      ),
      vertical: v.optional(WhatsAppBusinessVerticalSchema),
    }),
  )
  .output(WhatsAppBusinessProfileUpdateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
