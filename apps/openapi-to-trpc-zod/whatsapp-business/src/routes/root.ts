import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Application-ID': z.string().regex(/^[0-9]+$/),
        fields: z.string().exactOptional(),
        limit: z.int().min(1).max(100).default(25).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(ConnectedClientBusinessesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionApplicationIDWhatsappBusinessSolution: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Application-ID': z.string().regex(/^[0-9]+$/),
        owner_permissions: z
          .array(WhatsAppBusinessAccountConfigurablePermissionTaskSchema)
          .max(1)
          .meta({
            description:
              'Configurable permissions granted to the solution owner app. Currently supports\nonly MESSAGING permission. Use empty array if owner should not have configurable permissions.\n',
            examples: [['MESSAGING']],
          }),
        partner_app_id: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({
            description:
              'Facebook Application ID of the partner app that will participate in this solution.\nMust be a valid application ID accessible to the requesting entity.\n',
            examples: ['9876543210987654'],
          }),
        partner_permissions: z
          .array(WhatsAppBusinessAccountConfigurablePermissionTaskSchema)
          .max(1)
          .meta({
            description:
              'Configurable permissions granted to the partner app. Currently supports\nonly MESSAGING permission. Use empty array if partner should not have configurable permissions.\n',
            examples: [[]],
          }),
        solution_name: z
          .string()
          .min(2)
          .max(75)
          .meta({
            description:
              'Human-readable name for the Multi-Partner Solution. Used for identification\nand management purposes in partner dashboards and solution management interfaces.\n',
            examples: ['E-commerce Integration Solution'],
          }),
      }),
    )
    .output(WhatsAppBusinessSolutionCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionApplicationIDWhatsappBusinessSolutions: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Application-ID': z.string().regex(/^[0-9]+$/),
        role: WhatsAppBusinessSolutionApplicationRoleSchema.exactOptional(),
        fields: z.string().exactOptional(),
        limit: z.int().min(1).max(100).default(25).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(WhatsAppBusinessSolutionsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionBusinessIDAddPhoneNumbers: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Business-ID': z.string().regex(/^[0-9]+$/),
        phone_number: z
          .string()
          .meta({
            description:
              'Phone number to add to the business account. Accepts E.164 format or formatted numbers\nwith spaces, hyphens, and parentheses (e.g., +1234567890, +1 (631) 555-1000, +1-631-555-1000).\nThe phone number will be normalized and validated by the endpoint.\n',
            examples: ['+1234567890'],
          }),
      }),
    )
    .output(AddPhoneNumbersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionBusinessID: t.procedure
    .input(
      z.object({
        Version: z.string(),
        'Business-ID': z.string(),
        fields: z
          .string()
          .meta({ examples: ['id,name,timezone_id'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .string()
          .meta({ examples: ['506914307656634'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Lucky Shrub'] })
          .exactOptional(),
        timezone_id: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionBusinessIDPreverifiedNumbers: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Business-ID': z.string().regex(/^[0-9]+$/),
        fields: z.string().exactOptional(),
        limit: z.int().min(1).max(100).default(25).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        verification_status: PhoneNumberVerificationStatusSchema.exactOptional(),
        availability_status: PhoneNumberAvailabilityStatusSchema.exactOptional(),
        country_code: z
          .string()
          .regex(/^[A-Z]{2}$/)
          .exactOptional(),
      }),
    )
    .output(PreVerifiedPhoneNumbersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionBusinessIDClientWhatsappBusinessAccounts: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Business-ID': z.string().regex(/^[0-9]+$/),
        fields: z.string().exactOptional(),
        business_type: z.array(z.enum(['STANDARD', 'PREMIUM', 'ENTERPRISE'])).exactOptional(),
        limit: z.int().min(1).max(100).default(25).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        find: z.string().exactOptional(),
      }),
    )
    .output(ClientWhatsAppBusinessAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionBusinessIDOnboardPartnersToMmLite: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Business-ID': z.string().regex(/^[0-9]+$/),
        solution_id: z
          .string()
          .regex(/^[0-9]+$/)
          .exactOptional(),
      }),
    )
    .output(MMLiteOnboardingRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionBusinessIDOwnedWhatsappBusinessAccounts: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Business-ID': z.string().regex(/^[0-9]+$/),
        business_type: z.array(WhatsAppBusinessTypeSchema).exactOptional(),
        after: z.string().exactOptional(),
        first: z.int().min(1).max(100).exactOptional(),
        before: z.string().exactOptional(),
        last: z.int().min(1).max(100).exactOptional(),
        find: z
          .string()
          .regex(/^[0-9]+$/)
          .exactOptional(),
      }),
    )
    .output(WhatsAppBusinessAccountsConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionBusinessIDSharePreverifiedNumbers: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Business-ID': z.string().regex(/^[0-9]+$/),
        preverified_id: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({
            description:
              'Unique identifier of the pre-verified phone number to be shared.\nMust be a valid phone number ID that the requesting business owns or has sharing rights to.\n',
            examples: ['1234567890123456'],
          }),
        partner_business_id: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({
            description:
              'Business ID of the partner business that will receive access to the pre-verified phone number.\nMust be a valid business entity accessible to the requesting app.\n',
            examples: ['9876543210987654'],
          }),
      }),
    )
    .output(PreVerifiedPhoneNumberShareResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDBlockUsers: t.procedure
    .input(z.object({ Version: z.string(), 'Phone-Number-ID': z.string() }))
    .output(GetBlockedUsersDataSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDBlockUsers: t.procedure
    .input(
      z.object({
        Version: z.string(),
        'Phone-Number-ID': z.string(),
        block_users: z
          .array(
            z.object({
              user: z
                .string()
                .meta({ examples: ['+16505551234'] })
                .exactOptional(),
            }),
          )
          .meta({ examples: [[{ user: '+16505551234' }]] })
          .exactOptional(),
        messaging_product: z
          .string()
          .meta({ examples: ['whatsapp'] })
          .exactOptional(),
      }),
    )
    .output(BlockUsersDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionPhoneNumberIDBlockUsers: t.procedure
    .input(
      z.object({
        Version: z.string(),
        'Phone-Number-ID': z.string(),
        block_users: z
          .array(
            z.object({
              user: z
                .string()
                .meta({ examples: ['+16505551234'] })
                .exactOptional(),
            }),
          )
          .meta({ examples: [[{ user: '+16505551234' }]] })
          .exactOptional(),
        messaging_product: z
          .string()
          .meta({ examples: ['whatsapp'] })
          .exactOptional(),
      }),
    )
    .output(UnblockUsersDataSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDCallPermissions: t.procedure
    .input(
      z.object({
        Version: z.string().meta({ examples: ['v21.0'] }),
        'Phone-Number-ID': z.string().meta({ examples: ['102290129340398'] }),
        user_wa_id: z.string().meta({ examples: ['14085551234'] }),
      }),
    )
    .output(CallPermissionCheckResponsePayloadSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDCalls: t.procedure
    .input(
      z.object({
        Version: z.string().meta({ examples: ['v21.0'] }),
        'Phone-Number-ID': z.string().meta({ examples: ['102290129340398'] }),
        body: z.xor([CallRequestPayloadSchema, CallTerminateRequestPayloadSchema]),
      }),
    )
    .output(z.xor([CallResponsePayloadSchema, CallTerminateResponsePayloadSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDGroups: t.procedure
    .input(
      z.object({
        Version: z.string(),
        'Phone-Number-ID': z.string(),
        limit: z.int().min(1).max(1024).default(25).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .object({
            groups: z
              .array(
                z.object({
                  id: z.string().meta({ description: 'Group ID' }).exactOptional(),
                  subject: z.string().meta({ description: 'Group subject' }).exactOptional(),
                  created_at: z
                    .string()
                    .meta({ description: 'Group creation timestamp' })
                    .exactOptional(),
                }),
              )
              .exactOptional(),
          })
          .exactOptional(),
        paging: PagingInfoSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDGroups: t.procedure
    .input(
      z.object({
        Version: z.string(),
        'Phone-Number-ID': z.string(),
        messaging_product: z.literal('whatsapp').meta({ description: 'Messaging product' }),
        subject: z
          .string()
          .max(128)
          .meta({
            description: 'Group subject. Maximum 128 characters. Whitespace is trimmed.',
            examples: ['New Purchase Inquiry'],
          }),
        description: z
          .string()
          .max(2048)
          .meta({
            description: 'Group description. Maximum 2048 characters.',
            examples: [
              'Jim, an existing client, would like to learn about new car purchase options for current year models.',
            ],
          })
          .exactOptional(),
        join_approval_mode: z
          .enum(['approval_required', 'auto_approve'])
          .default('auto_approve')
          .meta({
            description:
              'Indicates if WhatsApp users who click the invitation link can join the group with or without being approved first.\n- approval_required: WhatsApp users must be approved via join request before they can access the group\n- auto_approve: WhatsApp users can join the group without approval\n',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        messaging_product: z
          .string()
          .meta({ examples: ['whatsapp'] })
          .exactOptional(),
        request_id: z
          .string()
          .meta({ description: 'Group creation request ID', examples: ['106540352242922'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDMarketingMessages: t.procedure
    .input(
      z.object({
        Version: z.string().meta({ examples: ['v20.0'] }),
        'Phone-Number-ID': z.string().meta({ examples: ['102290129340398'] }),
        messaging_product: z
          .literal('whatsapp')
          .meta({
            description: 'Messaging service used. Must be "whatsapp"',
            examples: ['whatsapp'],
          }),
        recipient_type: z
          .literal('individual')
          .meta({
            description: 'Type of recipient. Must be "individual"',
            examples: ['individual'],
          }),
        to: z
          .string()
          .meta({
            description: 'WhatsApp ID or phone number of the message recipient',
            examples: ['16315552222'],
          }),
        type: z
          .literal('template')
          .meta({ description: 'Type of message. Must be "template" for marketing messages' }),
        template: TemplateObjectSchema,
        product_policy: z
          .enum(['CLOUD_API_FALLBACK', 'STRICT'])
          .meta({
            description: 'Optional product policy setting',
            examples: ['CLOUD_API_FALLBACK'],
          })
          .exactOptional(),
        message_activity_sharing: z
          .boolean()
          .meta({
            description: 'Optional flag to control message activity sharing',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(MarketingMessageResponsePayloadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDMedia: t.procedure
    .input(
      z.object({
        Version: z.string(),
        'Phone-Number-ID': z.string(),
        file: z
          .string()
          .meta({ examples: ['@/local/path/file.ogg;type=ogg'] })
          .exactOptional(),
        messaging_product: z
          .string()
          .meta({ examples: ['whatsapp'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z
          .string()
          .meta({ examples: ['4490709327384033'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDMessages: t.procedure
    .input(z.object({ Version: z.string(), 'Phone-Number-ID': z.string(), body: MessageSchema }))
    .output(MessageResponsePayloadSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDMessageQrdls: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
        fields: z.string().exactOptional(),
        code: z
          .string()
          .regex(/^[A-Z2-7]{14}$/)
          .length(14)
          .exactOptional(),
        limit: z.int().min(1).max(25).default(25).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(QrCodeListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDMessageQrdls: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
        body: z.xor([CreateQrCodeRequestSchema, UpdateQrCodeRequestSchema]),
      }),
    )
    .output(QrCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDMessageQrdlsQRCodeID: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
        'QR-Code-ID': z
          .string()
          .regex(/^[A-Z2-7]{14}$/)
          .length(14),
        fields: z.string().exactOptional(),
      }),
    )
    .output(QrCodeResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionPhoneNumberIDMessageQrdlsQRCodeID: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
        'QR-Code-ID': z
          .string()
          .regex(/^[A-Z2-7]{14}$/)
          .length(14),
      }),
    )
    .output(DeleteQrCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDMessagesEncrypted: t.procedure
    .input(
      z.object({
        Version: z.string().meta({ examples: ['v22.0'] }),
        'Phone-Number-ID': z.string().meta({ examples: ['1234567890123456'] }),
        messaging_product: z
          .literal('whatsapp')
          .meta({
            description: 'Messaging service used for the request. Use whatsapp.',
            examples: ['whatsapp'],
          }),
        encrypted_contents: z
          .string()
          .meta({
            description:
              'JWE payload with encrypted messages structure. This should be a valid JWE token containing the encrypted message payload.',
            examples: ['eyJhbGciOiJSU0EtT0FFUCIsImVuYyI6IkExMjhDQkMtSFMyNTYifQ...'],
          }),
      }),
    )
    .output(EncryptedMessageResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDOfficialBusinessAccount: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
        fields: z.string().exactOptional(),
      }),
    )
    .output(OfficialBusinessAccountStatusSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDOfficialBusinessAccount: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
        business_website_url: z
          .url()
          .meta({
            description: 'Official business website URL',
            examples: ['https://www.meta.com'],
          }),
        primary_country_of_operation: z
          .string()
          .meta({ description: 'Primary country where the business operates', examples: ['US'] }),
        primary_language: z
          .string()
          .meta({ description: 'Primary language used by the business', examples: ['en_US'] })
          .exactOptional(),
        parent_business_or_brand: z
          .string()
          .max(255)
          .meta({
            description: 'Parent business or brand name',
            examples: ['Acme Corporation Ltd'],
          })
          .exactOptional(),
        supporting_links: z
          .array(z.url())
          .min(5)
          .max(10)
          .meta({
            description:
              'Supporting links that demonstrate business notability (minimum 5, maximum 10)',
            examples: [
              [
                'https://www.example.com/press1',
                'https://www.example.com/press2',
                'https://www.example.com/press3',
                'https://www.example.com/press4',
                'https://www.example.com/press5',
              ],
            ],
          })
          .exactOptional(),
        additional_supporting_information: z
          .string()
          .max(1000)
          .meta({
            description:
              'Additional information to support the Official Business Account application',
            examples: ['Leading provider of innovative business solutions'],
          })
          .exactOptional(),
      }),
    )
    .output(OfficialBusinessAccountUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberID: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
        fields: z
          .string()
          .meta({ examples: ['name_status,code_verification_status'] })
          .exactOptional(),
      }),
    )
    .output(PhoneNumberInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberID: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
        connection_status: WhatsAppBusinessAccountToNumberStatusSchema.exactOptional(),
        webhook_url: z
          .url()
          .meta({
            description: 'Webhook URL for receiving message notifications',
            examples: ['https://your-domain.com/webhook'],
          })
          .exactOptional(),
        whatsapp_business_api_data: WhatsAppBusinessApiDataSchema.exactOptional(),
        pin: z
          .string()
          .meta({
            description: 'Two-step verification PIN (can be empty string)',
            examples: ['123456'],
          })
          .exactOptional(),
        search_visibility: WAAPIBusinessGlobalSearchStateStatusSchema.exactOptional(),
        webhook_configuration: WebhookConfigurationSchema.exactOptional(),
        new_display_name: z
          .string()
          .min(2)
          .max(75)
          .meta({
            description: 'New display name for name verification request',
            examples: ['My Business Name'],
          })
          .exactOptional(),
        username: z
          .string()
          .meta({
            description: 'Username for the WhatsApp Business Account',
            examples: ['mybusiness'],
          })
          .exactOptional(),
      }),
    )
    .output(z.xor([MessageResponseSchema, SuccessResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDDeregister: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
      }),
    )
    .output(DeregisterResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDMessageHistory: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
        message_id: z.string().exactOptional(),
        fields: z.string().exactOptional(),
        limit: z.int().min(1).max(100).default(25).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(MessageHistoryResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDRegister: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
        messaging_product: z
          .literal('whatsapp')
          .meta({
            description: "Must be 'whatsapp' to indicate WhatsApp Business messaging product",
            examples: ['whatsapp'],
          }),
        pin: z
          .string()
          .regex(/^[0-9]{6}$/)
          .length(6)
          .meta({
            description: '6-digit PIN for two-step verification setup',
            examples: ['123456'],
          }),
        backup: WhatsAppBusinessAccountBackupSchema.exactOptional(),
        data_localization_region: WhatsAppDataLocalizationRegionSchema.exactOptional(),
        meta_store_retention_minutes: z
          .int()
          .min(60)
          .max(60)
          .meta({
            description: 'Message retention period in minutes (deprecated in v21+)',
            examples: [60],
          })
          .exactOptional(),
      }),
    )
    .output(WhatsAppBusinessPhoneNumberRegistrationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDRequestCode: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
        code_method: z
          .enum(['SMS', 'VOICE'])
          .meta({ description: 'Method for receiving the verification code', examples: ['SMS'] }),
        language: z
          .string()
          .regex(/^[a-z]{2}_[A-Z]{2}$/)
          .length(5)
          .meta({
            description: 'Language locale for the verification message',
            examples: ['en_US'],
          }),
      }),
    )
    .output(RequestCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDSettings: t.procedure
    .input(
      z.object({
        Version: z.string().meta({ examples: ['v22.0'] }),
        'Phone-Number-ID': z.string().meta({ examples: ['123456789012345'] }),
        include_sip_credentials: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(PhoneNumberSettingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDSettings: t.procedure
    .input(
      z.object({
        Version: z.string().meta({ examples: ['v22.0'] }),
        'Phone-Number-ID': z.string().meta({ examples: ['123456789012345'] }),
        body: z.xor([
          CallingSettingsRequestSchema,
          UserIdentityChangeSettingsRequestSchema,
          PayloadEncryptionSettingsRequestSchema,
          StorageConfigurationSettingsRequestSchema,
        ]),
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDVerifyCode: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
        code: z
          .string()
          .regex(/^[0-9]{6}$/)
          .meta({
            description: '6-digit verification code received via SMS or voice',
            examples: ['123456'],
          }),
      }),
    )
    .output(VerifyCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDWhatsappBusinessEncryption: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
        fields: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(WhatsAppBusinessEncryptionInfoSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDWhatsappBusinessEncryption: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
      }),
    )
    .output(WhatsAppBusinessEncryptionUploadResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDWhatsappBusinessProfile: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
        fields: z.string().exactOptional(),
      }),
    )
    .output(WhatsAppBusinessProfileResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDWhatsappBusinessProfile: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
        messaging_product: z
          .literal('whatsapp')
          .meta({
            description: 'The messaging service used for the request',
            examples: ['whatsapp'],
          }),
        about: z
          .string()
          .min(1)
          .max(139)
          .meta({
            description: "The text to display in business profile's About section",
            examples: ['Welcome to our business! We provide excellent service.'],
          })
          .exactOptional(),
        address: z
          .string()
          .max(256)
          .meta({
            description: 'The address of the business',
            examples: ['123 Business Street, City, State 12345'],
          })
          .exactOptional(),
        description: z
          .string()
          .max(256)
          .meta({
            description: 'Description of the business',
            examples: ['We are a leading provider of quality products and services.'],
          })
          .exactOptional(),
        email: z
          .email()
          .max(128)
          .meta({
            description: 'The contact email address of the business',
            examples: ['contact@business.com'],
          })
          .exactOptional(),
        profile_picture_handle: z
          .string()
          .meta({
            description: 'The handle of the profile picture generated from Resumable Upload API',
            examples: [
              '4:VGVzdC5wbmc=:aW1hZ2UvanBlZw==:ARat4Mt-L09JON3f30SmDkdyPSuyBkDDYiB4TFXuXISjdgHoNp2b7j882_9Jzr2tPrdKxi92UygyVzTivJiOvmebMpZ6MIjTik3gTyI3ZCQAgQ:e:1659995302:2022308451254161:636685196:ARZf1ftR5N6-qSLtklU',
            ],
          })
          .exactOptional(),
        websites: z
          .array(z.url().max(256))
          .max(2)
          .meta({
            description: 'URLs associated with the business',
            examples: [['https://www.business.com', 'https://www.facebook.com/business']],
          })
          .exactOptional(),
        vertical: WhatsAppBusinessVerticalSchema.exactOptional(),
      }),
    )
    .output(WhatsAppBusinessProfileUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDWhatsappCommerceSettings: t.procedure
    .input(z.object({ Version: z.string(), 'Phone-Number-ID': z.string() }))
    .output(
      z.object({
        data: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['527759822865714'] })
                .exactOptional(),
              is_cart_enabled: z
                .boolean()
                .meta({ examples: [true] })
                .exactOptional(),
              is_catalog_visible: z
                .boolean()
                .meta({ examples: [true] })
                .exactOptional(),
            }),
          )
          .meta({
            examples: [
              [{ id: '527759822865714', is_cart_enabled: true, is_catalog_visible: true }],
            ],
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDWhatsappCommerceSettings: t.procedure
    .input(
      z.object({
        Version: z.string(),
        'Phone-Number-ID': z.string(),
        is_cart_enabled: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
        is_catalog_visible: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDBusinessComplianceInfo: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
        fields: z.string().exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(BusinessComplianceInfoSchema).exactOptional() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDBusinessComplianceInfo: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
        messaging_product: z
          .literal('whatsapp')
          .meta({
            description: "Messaging product identifier, must be 'whatsapp'",
            examples: ['whatsapp'],
          }),
        entity_name: z
          .string()
          .min(2)
          .max(128)
          .meta({
            description: 'Legal name of the business entity',
            examples: ['Lucky Shrub Private Limited'],
          }),
        entity_type: BusinessEntityTypeSchema,
        entity_type_custom: z
          .string()
          .max(1024)
          .meta({
            description:
              'Custom entity type description when entity_type is "OTHER". Required for OTHER entity type.',
            examples: ['Limited Liability Partnership'],
          })
          .exactOptional(),
        is_registered: z
          .boolean()
          .meta({
            description:
              'Whether the business entity is officially registered with regulatory authorities. Can only be used with "OTHER" or "PARTNERSHIP" entity types.',
            examples: [true],
          })
          .exactOptional(),
        grievance_officer_details: GrievanceOfficerUpdateDetailsSchema,
        customer_care_details: CustomerCareUpdateDetailsSchema,
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({
            description: 'Indicates whether the compliance information was successfully updated',
            examples: [true],
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionGroupIdInviteLink: t.procedure
    .input(
      z.object({
        Version: z.string(),
        group_id: z.string(),
        messaging_product: z.literal('whatsapp'),
      }),
    )
    .output(
      z.object({
        messaging_product: z
          .string()
          .meta({ examples: ['whatsapp'] })
          .exactOptional(),
        invite_link: z
          .string()
          .meta({
            description: 'Group invite link',
            examples: ['https://chat.whatsapp.com/LINK_ID'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionGroupIdInviteLink: t.procedure
    .input(
      z.object({
        Version: z.string(),
        group_id: z.string(),
        messaging_product: z.literal('whatsapp'),
      }),
    )
    .output(
      z.object({
        messaging_product: z
          .string()
          .meta({ examples: ['whatsapp'] })
          .exactOptional(),
        success: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionGroupIdJoinRequests: t.procedure
    .input(z.object({ Version: z.string(), group_id: z.string() }))
    .output(
      z.object({
        data: z
          .array(
            z.object({
              join_request_id: z
                .string()
                .meta({
                  description: 'Join request ID',
                  examples: ['MTY0NjcwNDM1OTU6MTIwMzYzNDA0Njk0MjMzODIw'],
                })
                .exactOptional(),
              wa_id: z
                .string()
                .meta({ description: 'WhatsApp user ID', examples: ['16505551234'] })
                .exactOptional(),
              creation_timestamp: z
                .int()
                .meta({
                  description: 'Unix timestamp indicating when the join request was created',
                  examples: [1755548877],
                })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        paging: PagingInfoSchema.exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionGroupIdJoinRequests: t.procedure
    .input(
      z.object({
        Version: z.string(),
        group_id: z.string(),
        messaging_product: z.literal('whatsapp'),
        join_requests: z
          .array(
            z
              .string()
              .meta({
                description: 'Join request ID',
                examples: ['MTY0NjcwNDM1OTU6MTIwMzYzNDA0Njk0MjMzODIw'],
              }),
          )
          .meta({ description: 'Array of join request IDs to approve' }),
      }),
    )
    .output(
      z.object({
        messaging_product: z
          .string()
          .meta({ examples: ['whatsapp'] })
          .exactOptional(),
        approved_join_requests: z
          .array(z.string().meta({ description: 'ID of approved join request' }))
          .exactOptional(),
        failed_join_requests: z
          .array(
            z.object({
              join_request_id: z.string().exactOptional(),
              errors: z.array(ErrorSchema).exactOptional(),
            }),
          )
          .exactOptional(),
        errors: z.array(ErrorSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionGroupIdJoinRequests: t.procedure
    .input(
      z.object({
        Version: z.string(),
        group_id: z.string(),
        messaging_product: z.literal('whatsapp'),
        join_requests: z
          .array(z.string().meta({ description: 'Join request ID' }))
          .meta({ description: 'Array of join request IDs to reject' }),
      }),
    )
    .output(
      z.object({
        messaging_product: z
          .string()
          .meta({ examples: ['whatsapp'] })
          .exactOptional(),
        rejected_join_requests: z
          .array(z.string().meta({ description: 'ID of rejected join request' }))
          .exactOptional(),
        failed_join_requests: z
          .array(
            z.object({
              join_request_id: z.string().exactOptional(),
              errors: z.array(ErrorSchema).exactOptional(),
            }),
          )
          .exactOptional(),
        errors: z.array(ErrorSchema).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionGroupIdParticipants: t.procedure
    .input(
      z.object({
        Version: z.string(),
        group_id: z.string(),
        messaging_product: z.literal('whatsapp'),
        participants: z
          .array(
            z.object({
              user: z
                .string()
                .meta({
                  description: 'WhatsApp user phone number or WhatsApp user ID',
                  examples: ['+17865347866'],
                }),
            }),
          )
          .min(1)
          .max(8)
          .meta({
            description: 'Array of phone numbers or WhatsApp IDs to remove (max 8 participants)',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionGroupIdParticipants: t.procedure
    .input(
      z.object({
        Version: z.string(),
        group_id: z.string(),
        messaging_product: z.literal('whatsapp'),
        participants: z
          .array(
            z.object({
              user: z
                .string()
                .meta({
                  description: 'WhatsApp user phone number or WhatsApp user ID',
                  examples: ['+17865347866'],
                }),
            }),
          )
          .min(1)
          .max(8)
          .meta({
            description: 'Array of phone numbers or WhatsApp IDs to remove (max 8 participants)',
          }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionGroupId: t.procedure
    .input(
      z.object({ Version: z.string(), group_id: z.string(), fields: z.string().exactOptional() }),
    )
    .output(GroupInfoSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionGroupId: t.procedure
    .input(
      z.object({
        Version: z.string(),
        group_id: z.string(),
        messaging_product: z.literal('whatsapp'),
        subject: z
          .string()
          .max(128)
          .meta({ description: 'The new subject for the group', examples: ['Watch Enthusiasts'] })
          .exactOptional(),
        description: z
          .string()
          .max(2048)
          .meta({
            description: 'The new description for the group',
            examples: [
              'Join our community to discuss the latest timepieces, share watch reviews, and connect with fellow horology enthusiasts.',
            ],
          })
          .exactOptional(),
        profile_picture_file: z
          .string()
          .meta({ description: 'Path to an image file for group profile picture' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionGroupId: t.procedure
    .input(z.object({ Version: z.string(), group_id: z.string() }))
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionMediaID: t.procedure
    .input(
      z.object({
        Version: z.string(),
        'Media-ID': z.string(),
        phone_number_id: z
          .string()
          .meta({ examples: ['<PHONE_NUMBER_ID>'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        file_size: z
          .string()
          .meta({ examples: ['303833'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['2621233374848975'] })
          .exactOptional(),
        messaging_product: z
          .string()
          .meta({ examples: ['whatsapp'] })
          .exactOptional(),
        mime_type: z
          .string()
          .meta({ examples: ['image/jpeg'] })
          .exactOptional(),
        sha256: z
          .string()
          .meta({ examples: ['<HASH>'] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: ['<URL>'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionMediaID: t.procedure
    .input(
      z.object({
        Version: z.string(),
        'Media-ID': z.string(),
        phone_number_id: z
          .string()
          .meta({ examples: ['<PHONE_NUMBER_ID>'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionMediaURL: t.procedure
    .input(z.object({ Version: z.string(), 'Media-URL': z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionMessageHistoryIDEvents: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Message-History-ID': z.string().regex(/^[0-9]+$/),
        status_filter: WhatsAppMessageDeliveryStatusSchema.exactOptional(),
        fields: z.string().exactOptional(),
        limit: z.int().min(1).max(100).default(25).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(MessageHistoryEventsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionMigrationIntentID: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Migration-Intent-ID': z.string().regex(/^[0-9]+$/),
        fields: z.string().exactOptional(),
      }),
    )
    .output(WhatsAppBusinessAccountMigrationIntentSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPreVerifiedPhoneNumberID: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Pre-Verified-Phone-Number-ID': z.string().regex(/^[0-9]+$/),
        fields: z.string().exactOptional(),
      }),
    )
    .output(PreVerifiedPhoneNumberValidationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionPreVerifiedPhoneNumberID: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Pre-Verified-Phone-Number-ID': z.string().regex(/^[0-9]+$/),
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ description: 'Indicates whether the deletion was successful', examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPreVerifiedPhoneNumberIDPartners: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Pre-Verified-Phone-Number-ID': z.string().regex(/^[0-9]+$/),
        fields: z.string().exactOptional(),
        limit: z.int().min(1).max(100).default(25).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPreVerifiedPhoneNumberIDRequestCode: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Pre-Verified-Phone-Number-ID': z.string().regex(/^[0-9]+$/),
        code_method: z
          .enum(['SMS', 'VOICE'])
          .meta({ description: 'Method for receiving the verification code', examples: ['SMS'] }),
        language: z
          .string()
          .regex(/^[a-z]{2}_[A-Z]{2}$/)
          .length(5)
          .meta({
            description: 'Language locale for the verification message',
            examples: ['en_US'],
          }),
      }),
    )
    .output(RequestCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPreVerifiedPhoneNumberIDVerifyCode: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Pre-Verified-Phone-Number-ID': z.string().regex(/^[0-9]+$/),
        code: z
          .string()
          .regex(/^[0-9]{6}$/)
          .meta({
            description: '6-digit verification code received via SMS or voice',
            examples: ['123456'],
          }),
      }),
    )
    .output(VerifyCodeResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionSolutionIDAccessToken: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Solution-ID': z.string().regex(/^[0-9]+$/),
        business_id: z.string().regex(/^[0-9]+$/),
      }),
    )
    .output(WhatsAppBusinessSolutionAccessTokenSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionSolutionIDAcceptDeactivationRequest: t.procedure
    .input(
      z.object({
        Version: z
          .string()
          .regex(/^v[0-9]+\.[0-9]+$/)
          .meta({ examples: ['v23.0'] }),
        'Solution-ID': z.string().meta({ examples: ['12345678901234567'] }),
        fields: z
          .string()
          .meta({ examples: ['id,name,status,status_for_pending_request'] })
          .exactOptional(),
        body: z.object({}).meta({ examples: [{}] }),
      }),
    )
    .output(WhatsAppBusinessSolutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionSolutionIDAccept: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Solution-ID': z.string().regex(/^[0-9]+$/),
        partner_app_id: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({
            description:
              'ID of the partner application accepting the solution invitation.\nThis must match the app ID that received the original invitation.\n',
            examples: ['9876543210987654'],
          }),
        log_session_id: z
          .string()
          .meta({
            description:
              'Optional session identifier for logging and debugging purposes.\nUsed to track the acceptance flow across multiple API calls.\n',
            examples: ['session_12345_accept_solution'],
          })
          .exactOptional(),
      }),
    )
    .output(WhatsAppBusinessSolutionAcceptResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionSolutionID: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Solution-ID': z.string().regex(/^[0-9]+$/),
        fields: z.string().exactOptional(),
      }),
    )
    .output(WhatsAppBusinessSolutionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionSolutionIDRejectDeactivationRequest: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Solution-ID': z.string().regex(/^[0-9]+$/),
        fields: z.string().exactOptional(),
        reject_deactivation_request: z
          .boolean()
          .meta({
            description: 'Set to true to reject the pending deactivation request',
            examples: [true],
          }),
      }),
    )
    .output(WhatsAppBusinessSolutionSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionSolutionIDReject: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Solution-ID': z.string().regex(/^[0-9]+$/),
        request_type: z
          .enum(['PARTNERSHIP_REQUEST', 'DEACTIVATION_REQUEST'])
          .meta({
            description: 'Type of request being rejected',
            examples: ['PARTNERSHIP_REQUEST'],
          }),
        rejection_reason: z
          .string()
          .max(500)
          .meta({
            description: 'Optional reason for rejecting the request',
            examples: ['Partnership terms do not align with our business requirements'],
          })
          .exactOptional(),
        partner_app_id: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({
            description:
              'The app ID of the requesting partner. Required when request_type is PARTNERSHIP_REQUEST, not used for DEACTIVATION_REQUEST',
            examples: ['1234567890123456'],
          })
          .exactOptional(),
      }),
    )
    .output(SolutionRejectResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionSolutionIDSendDeactivationRequest: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Solution-ID': z.string().regex(/^[0-9]+$/),
        reason: z
          .string()
          .max(500)
          .meta({
            description: 'Optional reason for the deactivation request',
            examples: ['Solution no longer needed for current business operations'],
          })
          .exactOptional(),
      }),
    )
    .output(WhatsAppBusinessSolutionDeactivationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionUserIDAssignedWhatsappBusinessAccounts: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'User-ID': z.string().regex(/^[0-9]+$/),
        fields: z.string().exactOptional(),
        limit: z.int().min(1).max(100).default(25).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(AssignedAccountsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWhatsAppAccountNumberID: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WhatsApp-Account-Number-ID': z.string().regex(/^[0-9]+$/),
        fields: z.string().exactOptional(),
      }),
    )
    .output(WhatsAppAccountNumberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWhatsAppBusinessAccountIDAssignedUsers: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WhatsApp-Business-Account-ID': z.string().regex(/^[0-9]+$/),
        business: z.string().regex(/^[0-9]+$/),
        fields: z.string().exactOptional(),
        limit: z.int().min(1).max(100).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(AssignedUsersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWhatsAppBusinessAccountIDAssignedUsers: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WhatsApp-Business-Account-ID': z.string().regex(/^[0-9]+$/),
      }),
    )
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionWhatsAppBusinessAccountIDAssignedUsers: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WhatsApp-Business-Account-ID': z.string().regex(/^[0-9]+$/),
      }),
    )
    .output(SuccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDConversationalAutomation: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'Phone-Number-ID': z.string().regex(/^[0-9]+$/),
        enable_welcome_message: z
          .boolean()
          .default(false)
          .meta({
            description: 'Whether to enable welcome messages for new conversations',
            examples: [true],
          })
          .exactOptional(),
        prompts: z
          .array(
            z
              .string()
              .max(80)
              .meta({
                description: 'Individual conversation prompt text',
                examples: ['How can I help you today?'],
              }),
          )
          .max(3)
          .default([])
          .meta({
            description:
              'List of conversation prompts (ice breakers) to help guide customer interactions',
            examples: [
              [
                'How can I help you today?',
                'What product are you interested in?',
                'Do you need support?',
              ],
            ],
          })
          .exactOptional(),
        commands: z
          .array(BotCommandSchema)
          .max(30)
          .default([])
          .meta({
            description: 'List of bot commands for automated responses',
            examples: [
              [
                { command_name: 'help', command_description: 'Get help with your order' },
                { command_name: 'status', command_description: 'Check your order status' },
              ],
            ],
          })
          .exactOptional(),
      }),
    )
    .output(ConversationalAutomationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionBusinessIDExtendedcredits: t.procedure
    .input(z.object({ Version: z.string(), 'Business-ID': z.string() }))
    .output(
      z.object({
        data: z
          .array(
            z.object({
              id: z
                .string()
                .meta({ examples: ['1972385232742146'] })
                .exactOptional(),
              legal_entity_name: z
                .string()
                .meta({ examples: ['Lucky Shrub'] })
                .exactOptional(),
            }),
          )
          .meta({ examples: [[{ id: '1972385232742146', legal_entity_name: 'Lucky Shrub' }]] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDFlows: t.procedure
    .input(z.object({ Version: z.string(), 'WABA-ID': z.string() }))
    .output(
      z.object({
        data: z
          .array(
            z.object({
              categories: z
                .array(z.string().meta({ examples: ['SIGN_UP'] }))
                .meta({ examples: [['SIGN_UP']] })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['flow-1'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['my first flow'] })
                .exactOptional(),
              status: z
                .string()
                .meta({ examples: ['DRAFT'] })
                .exactOptional(),
              validation_errors: z
                .array(z.any())
                .meta({ examples: [[]] })
                .exactOptional(),
            }),
          )
          .meta({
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
          })
          .exactOptional(),
        paging: z
          .object({
            cursors: z
              .object({
                after: z
                  .string()
                  .meta({ examples: ['QVFIUnZAWV...'] })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({ examples: ['QVFIUnpKT...'] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDFlows: t.procedure
    .input(z.object({ Version: z.string(), 'WABA-ID': z.string() }))
    .output(
      z.object({
        id: z
          .string()
          .meta({ examples: ['flow-1'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDMigrateFlows: t.procedure
    .input(z.object({ Version: z.string(), 'WABA-ID': z.string() }))
    .output(
      z.object({
        failed_flows: z
          .array(
            z.object({
              error_code: z
                .string()
                .meta({ examples: ['4233041'] })
                .exactOptional(),
              error_message: z
                .string()
                .meta({ examples: ['Flows Migration Error: Flow name not found in source WABA.'] })
                .exactOptional(),
              source_name: z
                .string()
                .meta({ examples: ['leadgen'] })
                .exactOptional(),
            }),
          )
          .meta({
            examples: [
              [
                {
                  error_code: '4233041',
                  error_message: 'Flows Migration Error: Flow name not found in source WABA.',
                  source_name: 'leadgen',
                },
              ],
            ],
          })
          .exactOptional(),
        migrated_flows: z
          .array(
            z.object({
              migrated_id: z
                .string()
                .meta({ examples: ['dest-flow-1'] })
                .exactOptional(),
              source_id: z
                .string()
                .meta({ examples: ['source-flow-1'] })
                .exactOptional(),
              source_name: z
                .string()
                .meta({ examples: ['appointment'] })
                .exactOptional(),
            }),
          )
          .meta({
            examples: [
              [
                {
                  migrated_id: 'dest-flow-1',
                  source_id: 'source-flow-1',
                  source_name: 'appointment',
                },
              ],
            ],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionFlowID: t.procedure
    .input(
      z.object({
        Version: z.string(),
        'Flow-ID': z.string(),
        fields: z
          .string()
          .meta({
            examples: [
              'id,name,categories,preview,status,validation_errors,json_version,data_api_version,data_channel_uri,health_status,whatsapp_business_account,application',
            ],
          })
          .exactOptional(),
        date_format: z
          .string()
          .meta({ examples: ['U'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        application: z
          .object({
            id: z
              .string()
              .meta({ examples: ['app-1'] })
              .exactOptional(),
            link: z
              .string()
              .meta({ examples: ['https://www.facebook.com/games/?app_id=app-1'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['My Awesome App'] })
              .exactOptional(),
          })
          .exactOptional(),
        categories: z
          .array(z.string().meta({ examples: ['OTHER'] }))
          .meta({ examples: [['OTHER']] })
          .exactOptional(),
        data_api_version: z
          .string()
          .meta({ examples: ['3.0'] })
          .exactOptional(),
        data_channel_uri: z
          .string()
          .meta({ examples: ['https://example.com'] })
          .exactOptional(),
        health_status: z
          .object({
            can_send_message: z
              .string()
              .meta({ examples: ['BLOCKED'] })
              .exactOptional(),
            entities: z
              .array(
                z.object({
                  can_send_message: z
                    .string()
                    .meta({ examples: ['AVAILABLE'] })
                    .exactOptional(),
                  entity_type: z
                    .string()
                    .meta({ examples: ['FLOW'] })
                    .exactOptional(),
                  errors: z
                    .array(
                      z.object({
                        error_code: z
                          .number()
                          .meta({ examples: [141006] })
                          .exactOptional(),
                        error_description: z
                          .string()
                          .meta({
                            examples: [
                              'There is an error with the payment method. This will block business initiated conversations.',
                            ],
                          })
                          .exactOptional(),
                        possible_solution: z
                          .string()
                          .meta({
                            examples: [
                              'There was an error with your payment method. Please add a new payment method to the account.',
                            ],
                          })
                          .exactOptional(),
                      }),
                    )
                    .meta({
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
                    })
                    .exactOptional(),
                  id: z
                    .string()
                    .meta({ examples: ['flow-1'] })
                    .exactOptional(),
                }),
              )
              .meta({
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
              })
              .exactOptional(),
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['flow-1'] })
          .exactOptional(),
        json_version: z
          .string()
          .meta({ examples: ['2.1'] })
          .exactOptional(),
        metric: z
          .object({
            data_points: z
              .array(
                z.object({
                  data: z
                    .array(
                      z.object({
                        key: z
                          .string()
                          .meta({ examples: ['value'] })
                          .exactOptional(),
                        value: z
                          .number()
                          .meta({ examples: [138] })
                          .exactOptional(),
                      }),
                    )
                    .meta({ examples: [[{ key: 'value', value: 138 }]] })
                    .exactOptional(),
                  timestamp: z
                    .string()
                    .meta({ examples: ['2024-01-28T08:00:00+0000'] })
                    .exactOptional(),
                }),
              )
              .meta({
                examples: [
                  [
                    { data: [{ key: 'value', value: 138 }], timestamp: '2024-01-28T08:00:00+0000' },
                    { data: [{ key: 'value', value: 361 }], timestamp: '2024-01-29T08:00:00+0000' },
                  ],
                ],
              })
              .exactOptional(),
            granularity: z
              .string()
              .meta({ examples: ['DAY'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['ENDPOINT_REQUEST_COUNT'] })
              .exactOptional(),
          })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['my first flow'] })
          .exactOptional(),
        preview: z
          .object({
            expires_at: z
              .string()
              .meta({ examples: ['2023-05-21T11:18:09+0000'] })
              .exactOptional(),
            preview_url: z
              .string()
              .meta({
                examples: [
                  'https://business.facebook.com/wa/manage/flows/55000..../preview/?token=b9d6.....',
                ],
              })
              .exactOptional(),
          })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['DRAFT'] })
          .exactOptional(),
        validation_errors: z
          .array(z.any())
          .meta({ examples: [[]] })
          .exactOptional(),
        whatsapp_business_account: z
          .object({
            business_type: z
              .string()
              .meta({ examples: ['ent'] })
              .exactOptional(),
            id: z
              .string()
              .meta({ examples: ['waba-1'] })
              .exactOptional(),
            message_template_namespace: z
              .string()
              .meta({ examples: ['namespace-1'] })
              .exactOptional(),
            name: z
              .string()
              .meta({ examples: ['My Awesome WABA'] })
              .exactOptional(),
            timezone_id: z
              .string()
              .meta({ examples: ['54'] })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionFlowID: t.procedure
    .input(z.object({ Version: z.string(), 'Flow-ID': z.string() }))
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionFlowID: t.procedure
    .input(z.object({ Version: z.string(), 'Flow-ID': z.string() }))
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionFlowIDAssets: t.procedure
    .input(z.object({ Version: z.string(), 'Flow-ID': z.string() }))
    .output(
      z.object({
        data: z
          .array(
            z.object({
              asset_type: z
                .string()
                .meta({ examples: ['FLOW_JSON'] })
                .exactOptional(),
              download_url: z
                .string()
                .meta({
                  examples: ['https://scontent.xx.fbcdn.net/m1/v/t0.57323-24/An_Hq0jnfJ...'],
                })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['flow.json'] })
                .exactOptional(),
            }),
          )
          .meta({
            examples: [
              [
                {
                  asset_type: 'FLOW_JSON',
                  download_url: 'https://scontent.xx.fbcdn.net/m1/v/t0.57323-24/An_Hq0jnfJ...',
                  name: 'flow.json',
                },
              ],
            ],
          })
          .exactOptional(),
        paging: z
          .object({
            cursors: z
              .object({
                after: z
                  .string()
                  .meta({ examples: ['QVFIU...'] })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({ examples: ['QVFIU...'] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionFlowIDAssets: t.procedure
    .input(z.object({ Version: z.string(), 'Flow-ID': z.string() }))
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        validation_errors: z
          .array(
            z.object({
              column_end: z
                .number()
                .meta({ examples: [30] })
                .exactOptional(),
              column_start: z
                .number()
                .meta({ examples: [17] })
                .exactOptional(),
              error: z
                .string()
                .meta({ examples: ['INVALID_PROPERTY'] })
                .exactOptional(),
              error_type: z
                .string()
                .meta({ examples: ['JSON_SCHEMA_ERROR'] })
                .exactOptional(),
              line_end: z
                .number()
                .meta({ examples: [46] })
                .exactOptional(),
              line_start: z
                .number()
                .meta({ examples: [46] })
                .exactOptional(),
              message: z
                .string()
                .meta({
                  examples: [
                    'The property "initial-text" cannot be specified at "$root/screens/0/layout/children/2/children/0".',
                  ],
                })
                .exactOptional(),
            }),
          )
          .meta({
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
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionFlowIDPublish: t.procedure
    .input(z.object({ Version: z.string(), 'Flow-ID': z.string() }))
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionFlowIDDeprecate: t.procedure
    .input(z.object({ Version: z.string(), 'Flow-ID': z.string() }))
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDInProgressOnbehalfRequest: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
        fields: z.string().exactOptional(),
        limit: z.int().min(1).max(100).default(25).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(InProgressOnBehalfRequestResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionOBOMobilityIntentID: t.procedure
    .input(
      z.object({
        Version: z.string(),
        'OBO-Mobility-Intent-ID': z.string(),
        fields: z.string().exactOptional(),
      }),
    )
    .output(OBOMobilityIntentNodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDOboMobilityIntent: t.procedure
    .input(
      z.object({
        Version: z.string(),
        'WABA-ID': z.string(),
        solution_id: z
          .string()
          .meta({
            description: 'Unique identifier for the WhatsApp Business Solution',
            examples: ['2345678901234567'],
          }),
        intent_type: MobilityIntentTypeSchema,
        target_solution_id: z
          .string()
          .meta({
            description: 'Target solution ID for mobility operations (required for transfers)',
            examples: ['3456789012345678'],
          })
          .exactOptional(),
        mobility_reason: z
          .string()
          .max(500)
          .meta({
            description: 'Reason for the mobility intent',
            examples: ['Transferring account management to new solution provider'],
          })
          .exactOptional(),
        scheduled_execution_time: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Scheduled time for mobility execution (ISO 8601 format)',
            examples: ['2024-12-01T10:00:00Z'],
          })
          .exactOptional(),
        metadata: z
          .any()
          .meta({
            description: 'Additional metadata for the mobility operation',
            examples: [
              {
                partner_approval_id: 'approval_123456',
                business_justification: 'Business restructuring',
              },
            ],
          })
          .exactOptional(),
      }),
    )
    .output(OBOMobilityIntentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDPhoneNumbers: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
        fields: z.string().exactOptional(),
        filtering: z.string().exactOptional(),
        sort: z
          .enum([
            'creation_time.asc',
            'creation_time.desc',
            'last_onboarded_time.asc',
            'last_onboarded_time.desc',
          ])
          .exactOptional(),
        limit: z.int().min(1).max(100).default(25).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(WhatsAppBusinessAccountPhoneNumbersConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDPhoneNumbers: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
        phone_number: z
          .string()
          .regex(/^[1-9][0-9]{6,14}$/)
          .meta({
            description: 'Phone number in E.164 format without the + prefix',
            examples: ['16315551000'],
          }),
        verified_name: z
          .string()
          .min(2)
          .max(75)
          .meta({
            description: 'Business name to be verified for this phone number',
            examples: ['My Business Name'],
          }),
        cc: z
          .string()
          .regex(/^[0-9]{1,3}$/)
          .meta({ description: 'Country code for the phone number', examples: ['1'] })
          .exactOptional(),
        migrate_phone_number: z
          .boolean()
          .default(false)
          .meta({ description: 'Whether this is a phone number migration from on-premises' })
          .exactOptional(),
        preverified_id: z
          .string()
          .meta({
            description: 'Pre-verified phone number ID for BSP scenarios',
            examples: ['preverified_12345'],
          })
          .exactOptional(),
      }),
    )
    .output(PhoneNumberCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDSchedules: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
        fields: z.string().exactOptional(),
        filtering: z.string().exactOptional(),
        sort: z
          .enum(['created_time.asc', 'created_time.desc', 'updated_time.asc', 'updated_time.desc'])
          .exactOptional(),
        limit: z.int().min(1).max(100).default(25).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(WhatsAppBusinessAccountSchedulesConnectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDSchedules: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
        name: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description: 'Human-readable name for the schedule',
            examples: ['Business Hours Schedule'],
          }),
        schedule_type: WhatsAppScheduleTypeSchema,
        description: z
          .string()
          .max(500)
          .meta({
            description: 'Optional description of the schedule purpose',
            examples: ['Automated responses during business hours'],
          })
          .exactOptional(),
        start_time: z
          .string()
          .regex(
            /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
          )
          .meta({ description: 'Schedule start time in HH:MM format', examples: ['09:00'] }),
        end_time: z
          .string()
          .regex(
            /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
          )
          .meta({ description: 'Schedule end time in HH:MM format', examples: ['17:00'] }),
        timezone: z
          .string()
          .default('UTC')
          .meta({
            description: 'Timezone identifier for the schedule',
            examples: ['America/New_York'],
          })
          .exactOptional(),
        days_of_week: z
          .array(DayOfWeekSchema)
          .meta({
            description: 'Days of the week when the schedule is active',
            examples: [['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY']],
          })
          .exactOptional(),
        is_active: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether the schedule should be active upon creation' })
          .exactOptional(),
        recurrence_pattern: RecurrencePatternSchema.exactOptional(),
      }),
    )
    .output(ScheduleCreateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDSetOboMobilityIntent: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
        waba_id: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({
            description: 'WhatsApp Business Account ID for which to set OBO mobility intent',
            examples: ['1234567890123456'],
          }),
        solution_id: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({
            description: 'Unique identifier for the Multi-Partner Solution',
            examples: ['2345678901234567'],
          })
          .exactOptional(),
        app_id: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({
            description: 'Application ID requesting OBO mobility intent',
            examples: ['3456789012345678'],
          })
          .exactOptional(),
        actor_id: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({
            description: 'Actor ID performing the OBO mobility intent operation',
            examples: ['4567890123456789'],
          })
          .exactOptional(),
        client_mutation_id: z
          .string()
          .max(255)
          .meta({
            description: 'Client-provided mutation identifier for request tracking',
            examples: ['obo_mobility_intent_mutation_123'],
          })
          .exactOptional(),
      }),
    )
    .output(SetOBOMobilityIntentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDSetSolutionMigrationIntent: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
        solution_id: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({
            description: 'Unique identifier for the Multi-Partner Solution',
            examples: ['1234567890123456'],
          }),
        migration_intent: SolutionMigrationIntentSchema,
        target_solution_id: z
          .string()
          .regex(/^[0-9]+$/)
          .meta({
            description:
              'Target solution ID for migration (required for certain migration intents)',
            examples: ['2345678901234567'],
          })
          .exactOptional(),
        migration_reason: z
          .string()
          .max(500)
          .meta({
            description: 'Reason for the migration intent',
            examples: ['Migrating to new solution provider for enhanced features'],
          })
          .exactOptional(),
        scheduled_migration_time: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Scheduled time for migration execution (ISO 8601 format)',
            examples: ['2024-12-01T10:00:00Z'],
          })
          .exactOptional(),
      }),
    )
    .output(SetSolutionMigrationIntentResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDSolutions: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
        fields: z.string().exactOptional(),
        limit: z.int().min(1).max(100).default(25).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
      }),
    )
    .output(SolutionsListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDSubscribedApps: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
        fields: z.string().exactOptional(),
      }),
    )
    .output(SubscribedAppsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDSubscribedApps: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
        override_callback_uri: z
          .string()
          .meta({
            description: 'Custom webhook callback URL to override app default',
            examples: ['https://your-webhook-endpoint.com/webhook'],
          })
          .exactOptional(),
        verify_token: z
          .string()
          .meta({
            description: 'Verification token for webhook security',
            examples: ['YOUR_VERIFY_TOKEN_PLACEHOLDER'],
          })
          .exactOptional(),
      }),
    )
    .output(SubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionWABAIDSubscribedApps: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
      }),
    )
    .output(SubscriptionResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionTEMPLATEID: t.procedure
    .input(z.object({ Version: z.string(), TEMPLATE_ID: z.string() }))
    .output(
      z.object({
        category: z
          .string()
          .meta({ examples: ['MARKETING'] })
          .exactOptional(),
        components: z
          .array(
            z.object({
              buttons: z
                .array(
                  z.object({
                    text: z
                      .string()
                      .meta({ examples: ['Stop promotions'] })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({ examples: ['QUICK_REPLY'] })
                      .exactOptional(),
                  }),
                )
                .meta({ examples: [[{ text: 'Stop promotions', type: 'QUICK_REPLY' }]] })
                .exactOptional(),
              example: z
                .object({
                  body_text: z
                    .array(
                      z
                        .array(z.string().meta({ examples: ['Mark'] }))
                        .meta({ examples: [['Mark', 'FALL25']] }),
                    )
                    .meta({ examples: [[['Mark', 'FALL25']]] })
                    .exactOptional(),
                })
                .exactOptional(),
              format: z
                .string()
                .meta({ examples: ['TEXT'] })
                .exactOptional(),
              text: z
                .string()
                .meta({ examples: ['Fall Sale'] })
                .exactOptional(),
              type: z
                .string()
                .meta({ examples: ['HEADER'] })
                .exactOptional(),
            }),
          )
          .meta({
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
          })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['920070352646140'] })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en_US'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['2023_april_promo'] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['APPROVED'] })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionTEMPLATEID: t.procedure
    .input(
      z.object({
        Version: z.string(),
        TEMPLATE_ID: z.string(),
        category: z
          .string()
          .meta({ examples: ['MARKETING'] })
          .exactOptional(),
        components: z
          .array(
            z.object({
              buttons: z
                .array(
                  z.object({
                    text: z
                      .string()
                      .meta({ examples: ['Stop promotions'] })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({ examples: ['QUICK_REPLY'] })
                      .exactOptional(),
                  }),
                )
                .meta({ examples: [[{ text: 'Stop promotions', type: 'QUICK_REPLY' }]] })
                .exactOptional(),
              example: z
                .object({
                  body_text: z
                    .array(
                      z
                        .array(z.string().meta({ examples: ['Mark'] }))
                        .meta({ examples: [['Mark', 'FALL25']] }),
                    )
                    .meta({ examples: [[['Mark', 'FALL25']]] })
                    .exactOptional(),
                })
                .exactOptional(),
              format: z
                .string()
                .meta({ examples: ['TEXT'] })
                .exactOptional(),
              text: z
                .string()
                .meta({ examples: ['Fall Sale'] })
                .exactOptional(),
              type: z
                .string()
                .meta({ examples: ['HEADER'] })
                .exactOptional(),
            }),
          )
          .meta({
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
          })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en_US'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['2023_april_promo'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDMessageTemplates: t.procedure
    .input(
      z.object({
        Version: z.string(),
        'WABA-ID': z.string(),
        name: z
          .string()
          .meta({ examples: ['<TEMPLATE_NAME>'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        data: z
          .array(
            z.object({
              category: z
                .string()
                .meta({ examples: ['MARKETING'] })
                .exactOptional(),
              components: z
                .array(
                  z.object({
                    buttons: z
                      .array(
                        z.object({
                          text: z
                            .string()
                            .meta({ examples: ['Stop promotions'] })
                            .exactOptional(),
                          type: z
                            .string()
                            .meta({ examples: ['QUICK_REPLY'] })
                            .exactOptional(),
                        }),
                      )
                      .meta({ examples: [[{ text: 'Stop promotions', type: 'QUICK_REPLY' }]] })
                      .exactOptional(),
                    example: z
                      .object({
                        body_text: z
                          .array(
                            z
                              .array(z.string().meta({ examples: ['Mark'] }))
                              .meta({ examples: [['Mark', 'FALL25']] }),
                          )
                          .meta({ examples: [[['Mark', 'FALL25']]] })
                          .exactOptional(),
                      })
                      .exactOptional(),
                    format: z
                      .string()
                      .meta({ examples: ['TEXT'] })
                      .exactOptional(),
                    text: z
                      .string()
                      .meta({ examples: ['Fall Sale'] })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({ examples: ['HEADER'] })
                      .exactOptional(),
                  }),
                )
                .meta({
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
                })
                .exactOptional(),
              id: z
                .string()
                .meta({ examples: ['920070352646140'] })
                .exactOptional(),
              language: z
                .string()
                .meta({ examples: ['en_US'] })
                .exactOptional(),
              name: z
                .string()
                .meta({ examples: ['2023_april_promo'] })
                .exactOptional(),
              status: z
                .string()
                .meta({ examples: ['REJECTED'] })
                .exactOptional(),
            }),
          )
          .meta({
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
          })
          .exactOptional(),
        paging: z
          .object({
            cursors: z
              .object({
                after: z
                  .string()
                  .meta({ examples: ['MjQZD'] })
                  .exactOptional(),
                before: z
                  .string()
                  .meta({ examples: ['MAZDZD'] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDMessageTemplates: t.procedure
    .input(
      z.object({
        Version: z.string(),
        'WABA-ID': z.string(),
        category: z
          .string()
          .meta({ examples: ['MARKETING'] })
          .exactOptional(),
        components: z
          .array(
            z.object({
              buttons: z
                .array(
                  z.object({
                    flow_action: z
                      .string()
                      .meta({ examples: ['navigate'] })
                      .exactOptional(),
                    flow_id: z
                      .string()
                      .meta({ examples: ['{{Flow-ID}}'] })
                      .exactOptional(),
                    navigate_screen: z
                      .string()
                      .meta({ examples: ['<SCREEN_ID>'] })
                      .exactOptional(),
                    text: z
                      .string()
                      .meta({ examples: ['Check out this offer!'] })
                      .exactOptional(),
                    type: z
                      .string()
                      .meta({ examples: ['FLOW'] })
                      .exactOptional(),
                  }),
                )
                .meta({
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
                })
                .exactOptional(),
              text: z
                .string()
                .meta({ examples: ['Check out this new offer'] })
                .exactOptional(),
              type: z
                .string()
                .meta({ examples: ['body'] })
                .exactOptional(),
            }),
          )
          .meta({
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
          })
          .exactOptional(),
        language: z
          .string()
          .meta({ examples: ['en_US'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['<TEMPLATE_NAME>'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        category: z
          .string()
          .meta({ examples: ['AUTHENTICATION'] })
          .exactOptional(),
        id: z
          .string()
          .meta({ examples: ['1473688840035974'] })
          .exactOptional(),
        status: z
          .string()
          .meta({ examples: ['APPROVED'] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionWABAIDMessageTemplates: t.procedure
    .input(
      z.object({
        Version: z.string(),
        'WABA-ID': z.string(),
        name: z
          .string()
          .meta({ examples: ['<TEMPLATE_NAME>'] })
          .exactOptional(),
        hsm_id: z
          .string()
          .meta({ examples: ['<HSM_ID>'] })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDActivities: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
        fields: z.string().exactOptional(),
        limit: z.int().min(1).max(100).default(25).exactOptional(),
        after: z.string().exactOptional(),
        before: z.string().exactOptional(),
        since: z.string().exactOptional(),
        until: z.string().exactOptional(),
        activity_type: z.string().exactOptional(),
      }),
    )
    .output(ActivityListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAID: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
        fields: z.string().exactOptional(),
      }),
    )
    .output(WhatsAppBusinessAccountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAID: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-ID': z.string().regex(/^[0-9]+$/),
        name: z
          .string()
          .min(1)
          .max(100)
          .meta({
            description: 'Updated name for the WhatsApp Business Account',
            examples: ['Updated Business Name'],
          })
          .exactOptional(),
        timezone_id: z
          .string()
          .meta({
            description: 'Updated timezone identifier for the WhatsApp Business Account',
            examples: ['2'],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        success: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABABotID: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WABA-Bot-ID': z.string().regex(/^[0-9]+$/),
        fields: z.string().exactOptional(),
      }),
    )
    .output(WhatsAppBusinessBotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWhatsAppBusinessProfileID: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WhatsApp-Business-Profile-ID': z.string().regex(/^[0-9]+$/),
        fields: z.string().exactOptional(),
      }),
    )
    .output(WhatsAppBusinessProfileNodeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWhatsAppBusinessProfileID: t.procedure
    .input(
      z.object({
        Version: z.string().regex(/^v[0-9]+\.[0-9]+$/),
        'WhatsApp-Business-Profile-ID': z.string().regex(/^[0-9]+$/),
        messaging_product: z
          .literal('whatsapp')
          .meta({
            description: 'The messaging service used for the request',
            examples: ['whatsapp'],
          }),
        about: z
          .string()
          .min(1)
          .max(139)
          .meta({
            description: "The text to display in business profile's About section",
            examples: ['Welcome to our business! We provide excellent service.'],
          })
          .exactOptional(),
        address: z
          .string()
          .max(256)
          .meta({
            description: 'The address of the business',
            examples: ['123 Business Street, City, State 12345'],
          })
          .exactOptional(),
        description: z
          .string()
          .max(256)
          .meta({
            description: 'Description of the business',
            examples: ['We are a leading provider of quality products and services.'],
          })
          .exactOptional(),
        email: z
          .email()
          .max(128)
          .meta({
            description: 'The contact email address of the business',
            examples: ['contact@business.com'],
          })
          .exactOptional(),
        profile_picture_handle: z
          .string()
          .meta({
            description: 'The handle of the profile picture generated from Resumable Upload API',
            examples: [
              '4:VGVzdC5wbmc=:aW1hZ2UvanBlZw==:ARat4Mt-L09JON3f30SmDkdyPSuyBkDDYiB4TFXuXISjdgHoNp2b7j882_9Jzr2tPrdKxi92UygyVzTivJiOvmebMpZ6MIjTik3gTyI3ZCQAgQ:e:1659995302:2022308451254161:636685196:ARZf1ftR5N6-qSLtklU',
            ],
          })
          .exactOptional(),
        websites: z
          .array(z.url().max(256))
          .max(2)
          .meta({
            description: 'URLs associated with the business',
            examples: [['https://www.business.com', 'https://www.facebook.com/business']],
          })
          .exactOptional(),
        vertical: WhatsAppBusinessVerticalSchema.exactOptional(),
      }),
    )
    .output(WhatsAppBusinessProfileUpdateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
