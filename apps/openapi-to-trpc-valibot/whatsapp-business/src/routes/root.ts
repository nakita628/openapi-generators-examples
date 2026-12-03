import { initTRPC, TRPCError } from '@trpc/server'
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
  CallRequestPayloadSchema,
  CallResponsePayloadSchema,
  CallTerminateRequestPayloadSchema,
  CallTerminateResponsePayloadSchema,
  CallingSettingsRequestSchema,
  ClientWhatsAppBusinessAccountsResponseSchema,
  ConnectedClientBusinessesResponseSchema,
  ConversationalAutomationResponseSchema,
  CreateQrCodeRequestSchema,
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
  MessageSchema,
  MobilityIntentTypeSchema,
  OBOMobilityIntentNodeSchema,
  OBOMobilityIntentResponseSchema,
  OfficialBusinessAccountStatusSchema,
  OfficialBusinessAccountUpdateResponseSchema,
  PagingInfoSchema,
  PayloadEncryptionSettingsRequestSchema,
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
  StorageConfigurationSettingsRequestSchema,
  SubscribedAppsResponseSchema,
  SubscriptionResponseSchema,
  SuccessResponseSchema,
  TemplateObjectSchema,
  UnblockUsersDataSchema,
  UpdateQrCodeRequestSchema,
  UserIdentityChangeSettingsRequestSchema,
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

const t = initTRPC.create()

export const rootRouter = t.router({
  getVersionApplicationIDConnectedClientBusinesses: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Application-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        fields: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(ConnectedClientBusinessesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionApplicationIDWhatsappBusinessSolution: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionApplicationIDWhatsappBusinessSolutions: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Application-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        role: v.optional(WhatsAppBusinessSolutionApplicationRoleSchema),
        fields: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(WhatsAppBusinessSolutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionBusinessIDAddPhoneNumbers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionBusinessID: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionBusinessIDPreverifiedNumbers: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Business-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        fields: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        verification_status: v.optional(PhoneNumberVerificationStatusSchema),
        availability_status: v.optional(PhoneNumberAvailabilityStatusSchema),
        country_code: v.optional(v.pipe(v.string(), v.regex(/^[A-Z]{2}$/))),
      }),
    )
    .output(PreVerifiedPhoneNumbersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionBusinessIDClientWhatsappBusinessAccounts: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Business-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        fields: v.optional(v.string()),
        business_type: v.optional(v.array(v.picklist(['STANDARD', 'PREMIUM', 'ENTERPRISE']))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        find: v.optional(v.string()),
      }),
    )
    .output(ClientWhatsAppBusinessAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionBusinessIDOnboardPartnersToMmLite: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Business-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        solution_id: v.optional(v.pipe(v.string(), v.regex(/^[0-9]+$/))),
      }),
    )
    .output(MMLiteOnboardingRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionBusinessIDOwnedWhatsappBusinessAccounts: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Business-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        business_type: v.optional(v.array(WhatsAppBusinessTypeSchema)),
        after: v.optional(v.string()),
        first: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        before: v.optional(v.string()),
        last: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        find: v.optional(v.pipe(v.string(), v.regex(/^[0-9]+$/))),
      }),
    )
    .output(WhatsAppBusinessAccountsConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionBusinessIDSharePreverifiedNumbers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDBlockUsers: t.procedure
    .input(v.object({ Version: v.string(), 'Phone-Number-ID': v.string() }))
    .output(GetBlockedUsersDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDBlockUsers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionPhoneNumberIDBlockUsers: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDCallPermissions: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.metadata({ examples: ['v21.0'] })),
        'Phone-Number-ID': v.pipe(v.string(), v.metadata({ examples: ['102290129340398'] })),
        user_wa_id: v.pipe(v.string(), v.metadata({ examples: ['14085551234'] })),
      }),
    )
    .output(CallPermissionCheckResponsePayloadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDCalls: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.metadata({ examples: ['v21.0'] })),
        'Phone-Number-ID': v.pipe(v.string(), v.metadata({ examples: ['102290129340398'] })),
        body: v.union([CallRequestPayloadSchema, CallTerminateRequestPayloadSchema]),
      }),
    )
    .output(v.union([CallResponsePayloadSchema, CallTerminateResponsePayloadSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDGroups: t.procedure
    .input(
      v.object({
        Version: v.string(),
        'Phone-Number-ID': v.string(),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(1024)), 25),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDGroups: t.procedure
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
        join_approval_mode: v.pipe(
          v.optional(v.picklist(['approval_required', 'auto_approve']), 'auto_approve'),
          v.description(
            'Indicates if WhatsApp users who click the invitation link can join the group with or without being approved first.\n- approval_required: WhatsApp users must be approved via join request before they can access the group\n- auto_approve: WhatsApp users can join the group without approval\n',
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDMarketingMessages: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDMedia: t.procedure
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
      v.partial(
        v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['4490709327384033'] })) }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDMessages: t.procedure
    .input(v.object({ Version: v.string(), 'Phone-Number-ID': v.string(), body: MessageSchema }))
    .output(MessageResponsePayloadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDMessageQrdls: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        fields: v.optional(v.string()),
        code: v.optional(v.pipe(v.string(), v.regex(/^[A-Z2-7]{14}$/), v.codePoints(14))),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(25)), 25),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(QrCodeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDMessageQrdls: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        body: v.union([CreateQrCodeRequestSchema, UpdateQrCodeRequestSchema]),
      }),
    )
    .output(QrCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDMessageQrdlsQRCodeID: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        'QR-Code-ID': v.pipe(v.string(), v.regex(/^[A-Z2-7]{14}$/), v.codePoints(14)),
        fields: v.optional(v.string()),
      }),
    )
    .output(QrCodeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionPhoneNumberIDMessageQrdlsQRCodeID: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        'QR-Code-ID': v.pipe(v.string(), v.regex(/^[A-Z2-7]{14}$/), v.codePoints(14)),
      }),
    )
    .output(DeleteQrCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDMessagesEncrypted: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDOfficialBusinessAccount: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        fields: v.optional(v.string()),
      }),
    )
    .output(OfficialBusinessAccountStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDOfficialBusinessAccount: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberID: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberID: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDDeregister: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    )
    .output(DeregisterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDMessageHistory: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        message_id: v.optional(v.string()),
        fields: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(MessageHistoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDRegister: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDRequestCode: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDSettings: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.metadata({ examples: ['v22.0'] })),
        'Phone-Number-ID': v.pipe(v.string(), v.metadata({ examples: ['123456789012345'] })),
        include_sip_credentials: v.optional(v.boolean(), false),
      }),
    )
    .output(PhoneNumberSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDSettings: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.metadata({ examples: ['v22.0'] })),
        'Phone-Number-ID': v.pipe(v.string(), v.metadata({ examples: ['123456789012345'] })),
        body: v.union([
          CallingSettingsRequestSchema,
          UserIdentityChangeSettingsRequestSchema,
          PayloadEncryptionSettingsRequestSchema,
          StorageConfigurationSettingsRequestSchema,
        ]),
      }),
    )
    .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDVerifyCode: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDWhatsappBusinessEncryption: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        fields: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(WhatsAppBusinessEncryptionInfoSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDWhatsappBusinessEncryption: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    )
    .output(WhatsAppBusinessEncryptionUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDWhatsappBusinessProfile: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        fields: v.optional(v.string()),
      }),
    )
    .output(WhatsAppBusinessProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDWhatsappBusinessProfile: t.procedure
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
            v.metadata({
              examples: ['We are a leading provider of quality products and services.'],
            }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDWhatsappCommerceSettings: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDWhatsappCommerceSettings: t.procedure
    .input(
      v.object({
        Version: v.string(),
        'Phone-Number-ID': v.string(),
        is_cart_enabled: v.optional(v.pipe(v.string(), v.metadata({ examples: ['true'] }))),
        is_catalog_visible: v.optional(v.pipe(v.string(), v.metadata({ examples: ['true'] }))),
      }),
    )
    .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDBusinessComplianceInfo: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        fields: v.optional(v.string()),
      }),
    )
    .output(v.partial(v.object({ data: v.array(BusinessComplianceInfoSchema) })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDBusinessComplianceInfo: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionGroupIdInviteLink: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionGroupIdInviteLink: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionGroupIdJoinRequests: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionGroupIdJoinRequests: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionGroupIdJoinRequests: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionGroupIdParticipants: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionGroupIdParticipants: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionGroupId: t.procedure
    .input(v.object({ Version: v.string(), group_id: v.string(), fields: v.optional(v.string()) }))
    .output(GroupInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionGroupId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionGroupId: t.procedure
    .input(v.object({ Version: v.string(), group_id: v.string() }))
    .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionMediaID: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionMediaID: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionMediaURL: t.procedure
    .input(v.object({ Version: v.string(), 'Media-URL': v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionMessageHistoryIDEvents: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Message-History-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        status_filter: v.optional(WhatsAppMessageDeliveryStatusSchema),
        fields: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(MessageHistoryEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionMigrationIntentID: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Migration-Intent-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        fields: v.optional(v.string()),
      }),
    )
    .output(WhatsAppBusinessAccountMigrationIntentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPreVerifiedPhoneNumberID: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Pre-Verified-Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        fields: v.optional(v.string()),
      }),
    )
    .output(PreVerifiedPhoneNumberValidationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionPreVerifiedPhoneNumberID: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPreVerifiedPhoneNumberIDPartners: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Pre-Verified-Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        fields: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPreVerifiedPhoneNumberIDRequestCode: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPreVerifiedPhoneNumberIDVerifyCode: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionSolutionIDAccessToken: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Solution-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        business_id: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    )
    .output(WhatsAppBusinessSolutionAccessTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionSolutionIDAcceptDeactivationRequest: t.procedure
    .input(
      v.object({
        Version: v.pipe(
          v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
          v.metadata({ examples: ['v23.0'] }),
        ),
        'Solution-ID': v.pipe(v.string(), v.metadata({ examples: ['12345678901234567'] })),
        fields: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ examples: ['id,name,status,status_for_pending_request'] }),
          ),
        ),
        body: v.pipe(v.object({}), v.metadata({ examples: [{}] })),
      }),
    )
    .output(WhatsAppBusinessSolutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionSolutionIDAccept: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionSolutionID: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Solution-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        fields: v.optional(v.string()),
      }),
    )
    .output(WhatsAppBusinessSolutionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionSolutionIDRejectDeactivationRequest: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionSolutionIDReject: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionSolutionIDSendDeactivationRequest: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionUserIDAssignedWhatsappBusinessAccounts: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'User-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        fields: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(AssignedAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWhatsAppAccountNumberID: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WhatsApp-Account-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        fields: v.optional(v.string()),
      }),
    )
    .output(WhatsAppAccountNumberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWhatsAppBusinessAccountIDAssignedUsers: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WhatsApp-Business-Account-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        business: v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        fields: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100))),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(AssignedUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWhatsAppBusinessAccountIDAssignedUsers: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WhatsApp-Business-Account-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    )
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionWhatsAppBusinessAccountIDAssignedUsers: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WhatsApp-Business-Account-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    )
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDConversationalAutomation: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'Phone-Number-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        enable_welcome_message: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether to enable welcome messages for new conversations'),
          v.metadata({ examples: [true] }),
        ),
        prompts: v.pipe(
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
        commands: v.pipe(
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
      }),
    )
    .output(ConversationalAutomationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionBusinessIDExtendedcredits: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDFlows: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDFlows: t.procedure
    .input(v.object({ Version: v.string(), 'WABA-ID': v.string() }))
    .output(v.partial(v.object({ id: v.pipe(v.string(), v.metadata({ examples: ['flow-1'] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDMigrateFlows: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionFlowID: t.procedure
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
                      {
                        data: [{ key: 'value', value: 138 }],
                        timestamp: '2024-01-28T08:00:00+0000',
                      },
                      {
                        data: [{ key: 'value', value: 361 }],
                        timestamp: '2024-01-29T08:00:00+0000',
                      },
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
              expires_at: v.pipe(
                v.string(),
                v.metadata({ examples: ['2023-05-21T11:18:09+0000'] }),
              ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionFlowID: t.procedure
    .input(v.object({ Version: v.string(), 'Flow-ID': v.string() }))
    .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionFlowID: t.procedure
    .input(v.object({ Version: v.string(), 'Flow-ID': v.string() }))
    .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionFlowIDAssets: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionFlowIDAssets: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionFlowIDPublish: t.procedure
    .input(v.object({ Version: v.string(), 'Flow-ID': v.string() }))
    .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionFlowIDDeprecate: t.procedure
    .input(v.object({ Version: v.string(), 'Flow-ID': v.string() }))
    .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDInProgressOnbehalfRequest: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        fields: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(InProgressOnBehalfRequestResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionOBOMobilityIntentID: t.procedure
    .input(
      v.object({
        Version: v.string(),
        'OBO-Mobility-Intent-ID': v.string(),
        fields: v.optional(v.string()),
      }),
    )
    .output(OBOMobilityIntentNodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDOboMobilityIntent: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDPhoneNumbers: t.procedure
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(WhatsAppBusinessAccountPhoneNumbersConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDPhoneNumbers: t.procedure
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
        migrate_phone_number: v.pipe(
          v.optional(v.boolean(), false),
          v.description('Whether this is a phone number migration from on-premises'),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDSchedules: t.procedure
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
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(WhatsAppBusinessAccountSchedulesConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDSchedules: t.procedure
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
        timezone: v.pipe(
          v.optional(v.string(), 'UTC'),
          v.description('Timezone identifier for the schedule'),
          v.metadata({ examples: ['America/New_York'] }),
        ),
        days_of_week: v.optional(
          v.pipe(
            v.array(DayOfWeekSchema),
            v.description('Days of the week when the schedule is active'),
            v.metadata({ examples: [['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY']] }),
          ),
        ),
        is_active: v.pipe(
          v.optional(v.boolean(), true),
          v.description('Whether the schedule should be active upon creation'),
        ),
        recurrence_pattern: v.optional(RecurrencePatternSchema),
      }),
    )
    .output(ScheduleCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDSetOboMobilityIntent: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDSetSolutionMigrationIntent: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDSolutions: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        fields: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
      }),
    )
    .output(SolutionsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDSubscribedApps: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        fields: v.optional(v.string()),
      }),
    )
    .output(SubscribedAppsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDSubscribedApps: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionWABAIDSubscribedApps: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
      }),
    )
    .output(SubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionTEMPLATEID: t.procedure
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
                  {
                    text: 'Not interested in any of our sales? Tap Stop Promotions',
                    type: 'FOOTER',
                  },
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionTEMPLATEID: t.procedure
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
                  {
                    text: 'Not interested in any of our sales? Tap Stop Promotions',
                    type: 'FOOTER',
                  },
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDMessageTemplates: t.procedure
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
                                  type: v.pipe(
                                    v.string(),
                                    v.metadata({ examples: ['QUICK_REPLY'] }),
                                  ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDMessageTemplates: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionWABAIDMessageTemplates: t.procedure
    .input(
      v.object({
        Version: v.string(),
        'WABA-ID': v.string(),
        name: v.optional(v.pipe(v.string(), v.metadata({ examples: ['<TEMPLATE_NAME>'] }))),
        hsm_id: v.optional(v.pipe(v.string(), v.metadata({ examples: ['<HSM_ID>'] }))),
      }),
    )
    .output(v.partial(v.object({ success: v.pipe(v.boolean(), v.metadata({ examples: [true] })) })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDActivities: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        fields: v.optional(v.string()),
        limit: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(100)), 25),
        after: v.optional(v.string()),
        before: v.optional(v.string()),
        since: v.optional(v.string()),
        until: v.optional(v.string()),
        activity_type: v.optional(v.string()),
      }),
    )
    .output(ActivityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAID: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WABA-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        fields: v.optional(v.string()),
      }),
    )
    .output(WhatsAppBusinessAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAID: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABABotID: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WABA-Bot-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        fields: v.optional(v.string()),
      }),
    )
    .output(WhatsAppBusinessBotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWhatsAppBusinessProfileID: t.procedure
    .input(
      v.object({
        Version: v.pipe(v.string(), v.regex(/^v[0-9]+\.[0-9]+$/)),
        'WhatsApp-Business-Profile-ID': v.pipe(v.string(), v.regex(/^[0-9]+$/)),
        fields: v.optional(v.string()),
      }),
    )
    .output(WhatsAppBusinessProfileNodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWhatsAppBusinessProfileID: t.procedure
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
            v.metadata({
              examples: ['We are a leading provider of quality products and services.'],
            }),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
