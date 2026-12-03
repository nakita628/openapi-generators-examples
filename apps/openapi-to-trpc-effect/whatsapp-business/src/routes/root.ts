import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Application-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConnectedClientBusinessesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionApplicationIDWhatsappBusinessSolution: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Application-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          owner_permissions: Schema.Array(WhatsAppBusinessAccountConfigurablePermissionTaskSchema)
            .check(Schema.isMaxLength(1))
            .annotate({
              description:
                'Configurable permissions granted to the solution owner app. Currently supports\nonly MESSAGING permission. Use empty array if owner should not have configurable permissions.\n',
              jsonSchemaExamples: [['MESSAGING']],
            }),
          partner_app_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
            description:
              'Facebook Application ID of the partner app that will participate in this solution.\nMust be a valid application ID accessible to the requesting entity.\n',
            jsonSchemaExamples: ['9876543210987654'],
          }),
          partner_permissions: Schema.Array(WhatsAppBusinessAccountConfigurablePermissionTaskSchema)
            .check(Schema.isMaxLength(1))
            .annotate({
              description:
                'Configurable permissions granted to the partner app. Currently supports\nonly MESSAGING permission. Use empty array if partner should not have configurable permissions.\n',
              jsonSchemaExamples: [[]],
            }),
          solution_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 75, {
              expected: 'a string of at most 75 characters',
            }),
          ).annotate({
            description:
              'Human-readable name for the Multi-Partner Solution. Used for identification\nand management purposes in partner dashboards and solution management interfaces.\n',
            jsonSchemaExamples: ['E-commerce Integration Solution'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsAppBusinessSolutionCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionApplicationIDWhatsappBusinessSolutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Application-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          role: Schema.optionalKey(WhatsAppBusinessSolutionApplicationRoleSchema),
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsAppBusinessSolutionsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionBusinessIDAddPhoneNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Business-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          phone_number: Schema.String.annotate({
            description:
              'Phone number to add to the business account. Accepts E.164 format or formatted numbers\nwith spaces, hyphens, and parentheses (e.g., +1234567890, +1 (631) 555-1000, +1-631-555-1000).\nThe phone number will be normalized and validated by the endpoint.\n',
            jsonSchemaExamples: ['+1234567890'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AddPhoneNumbersResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionBusinessID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String,
          'Business-ID': Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['id,name,timezone_id'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['506914307656634'] }),
          ),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Lucky Shrub'] })),
          timezone_id: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionBusinessIDPreverifiedNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Business-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          verification_status: Schema.optionalKey(PhoneNumberVerificationStatusSchema),
          availability_status: Schema.optionalKey(PhoneNumberAvailabilityStatusSchema),
          country_code: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[A-Z]{2}$/))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PreVerifiedPhoneNumbersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionBusinessIDClientWhatsappBusinessAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Business-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(Schema.String),
          business_type: Schema.optionalKey(
            Schema.Array(Schema.Literals(['STANDARD', 'PREMIUM', 'ENTERPRISE'])),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          find: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ClientWhatsAppBusinessAccountsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionBusinessIDOnboardPartnersToMmLite: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Business-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          solution_id: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]+$/))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MMLiteOnboardingRequestSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionBusinessIDOwnedWhatsappBusinessAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Business-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          business_type: Schema.optionalKey(Schema.Array(WhatsAppBusinessTypeSchema)),
          after: Schema.optionalKey(Schema.String),
          first: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          before: Schema.optionalKey(Schema.String),
          last: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          find: Schema.optionalKey(Schema.String.check(Schema.isPattern(/^[0-9]+$/))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsAppBusinessAccountsConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionBusinessIDSharePreverifiedNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Business-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          preverified_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
            description:
              'Unique identifier of the pre-verified phone number to be shared.\nMust be a valid phone number ID that the requesting business owns or has sharing rights to.\n',
            jsonSchemaExamples: ['1234567890123456'],
          }),
          partner_business_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
            description:
              'Business ID of the partner business that will receive access to the pre-verified phone number.\nMust be a valid business entity accessible to the requesting app.\n',
            jsonSchemaExamples: ['9876543210987654'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PreVerifiedPhoneNumberShareResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDBlockUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Phone-Number-ID': Schema.String }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GetBlockedUsersDataSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDBlockUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String,
          'Phone-Number-ID': Schema.String,
          block_users: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                user: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['+16505551234'] }),
                ),
              }),
            ).annotate({ jsonSchemaExamples: [[{ user: '+16505551234' }]] }),
          ),
          messaging_product: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BlockUsersDataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionPhoneNumberIDBlockUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String,
          'Phone-Number-ID': Schema.String,
          block_users: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                user: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['+16505551234'] }),
                ),
              }),
            ).annotate({ jsonSchemaExamples: [[{ user: '+16505551234' }]] }),
          ),
          messaging_product: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UnblockUsersDataSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDCallPermissions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.annotate({ jsonSchemaExamples: ['v21.0'] }),
          'Phone-Number-ID': Schema.String.annotate({ jsonSchemaExamples: ['102290129340398'] }),
          user_wa_id: Schema.String.annotate({ jsonSchemaExamples: ['14085551234'] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CallPermissionCheckResponsePayloadSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDCalls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.annotate({ jsonSchemaExamples: ['v21.0'] }),
          'Phone-Number-ID': Schema.String.annotate({ jsonSchemaExamples: ['102290129340398'] }),
          body: Schema.Union([CallRequestPayloadSchema, CallTerminateRequestPayloadSchema]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Union([CallResponsePayloadSchema, CallTerminateResponsePayloadSchema]),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String,
          'Phone-Number-ID': Schema.String,
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(1024),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Struct({
              groups: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    id: Schema.optionalKey(Schema.String.annotate({ description: 'Group ID' })),
                    subject: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Group subject' }),
                    ),
                    created_at: Schema.optionalKey(
                      Schema.String.annotate({ description: 'Group creation timestamp' }),
                    ),
                  }),
                ),
              ),
            }),
          ),
          paging: Schema.optionalKey(PagingInfoSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDGroups: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String,
          'Phone-Number-ID': Schema.String,
          messaging_product: Schema.Literal('whatsapp').annotate({
            description: 'Messaging product',
          }),
          subject: Schema.String.check(
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({
            description: 'Group subject. Maximum 128 characters. Whitespace is trimmed.',
            jsonSchemaExamples: ['New Purchase Inquiry'],
          }),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description: 'Group description. Maximum 2048 characters.',
              jsonSchemaExamples: [
                'Jim, an existing client, would like to learn about new car purchase options for current year models.',
              ],
            }),
          ),
          join_approval_mode: Schema.Literals(['approval_required', 'auto_approve'])
            .pipe(Schema.withDecodingDefault(Effect.succeed('auto_approve')))
            .annotate({
              description:
                'Indicates if WhatsApp users who click the invitation link can join the group with or without being approved first.\n- approval_required: WhatsApp users must be approved via join request before they can access the group\n- auto_approve: WhatsApp users can join the group without approval\n',
            }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messaging_product: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
          ),
          request_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Group creation request ID',
              jsonSchemaExamples: ['106540352242922'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDMarketingMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.annotate({ jsonSchemaExamples: ['v20.0'] }),
          'Phone-Number-ID': Schema.String.annotate({ jsonSchemaExamples: ['102290129340398'] }),
          messaging_product: Schema.Literal('whatsapp').annotate({
            description: 'Messaging service used. Must be "whatsapp"',
            jsonSchemaExamples: ['whatsapp'],
          }),
          recipient_type: Schema.Literal('individual').annotate({
            description: 'Type of recipient. Must be "individual"',
            jsonSchemaExamples: ['individual'],
          }),
          to: Schema.String.annotate({
            description: 'WhatsApp ID or phone number of the message recipient',
            jsonSchemaExamples: ['16315552222'],
          }),
          type: Schema.Literal('template').annotate({
            description: 'Type of message. Must be "template" for marketing messages',
          }),
          template: TemplateObjectSchema,
          product_policy: Schema.optionalKey(
            Schema.Literals(['CLOUD_API_FALLBACK', 'STRICT']).annotate({
              description: 'Optional product policy setting',
              jsonSchemaExamples: ['CLOUD_API_FALLBACK'],
            }),
          ),
          message_activity_sharing: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Optional flag to control message activity sharing',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MarketingMessageResponsePayloadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDMedia: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String,
          'Phone-Number-ID': Schema.String,
          file: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['@/local/path/file.ogg;type=ogg'] }),
          ),
          messaging_product: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['4490709327384033'] }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String,
          'Phone-Number-ID': Schema.String,
          body: MessageSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageResponsePayloadSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDMessageQrdls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(Schema.String),
          code: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[A-Z2-7]{14}$/),
              Schema.makeFilter((input) => [...input].length === 14, {
                expected: 'a string of 14 characters',
              }),
            ),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(25),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QrCodeListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDMessageQrdls: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          body: Schema.Union([CreateQrCodeRequestSchema, UpdateQrCodeRequestSchema]),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QrCodeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDMessageQrdlsQRCodeID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          'QR-Code-ID': Schema.String.check(
            Schema.isPattern(/^[A-Z2-7]{14}$/),
            Schema.makeFilter((input) => [...input].length === 14, {
              expected: 'a string of 14 characters',
            }),
          ),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(QrCodeResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionPhoneNumberIDMessageQrdlsQRCodeID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          'QR-Code-ID': Schema.String.check(
            Schema.isPattern(/^[A-Z2-7]{14}$/),
            Schema.makeFilter((input) => [...input].length === 14, {
              expected: 'a string of 14 characters',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeleteQrCodeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDMessagesEncrypted: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.annotate({ jsonSchemaExamples: ['v22.0'] }),
          'Phone-Number-ID': Schema.String.annotate({ jsonSchemaExamples: ['1234567890123456'] }),
          messaging_product: Schema.Literal('whatsapp').annotate({
            description: 'Messaging service used for the request. Use whatsapp.',
            jsonSchemaExamples: ['whatsapp'],
          }),
          encrypted_contents: Schema.String.annotate({
            description:
              'JWE payload with encrypted messages structure. This should be a valid JWE token containing the encrypted message payload.',
            jsonSchemaExamples: ['eyJhbGciOiJSU0EtT0FFUCIsImVuYyI6IkExMjhDQkMtSFMyNTYifQ...'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(EncryptedMessageResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDOfficialBusinessAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OfficialBusinessAccountStatusSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDOfficialBusinessAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          business_website_url: Schema.String.check(
            Schema.makeFilter((input) => URL.canParse(input)),
          ).annotate({
            description: 'Official business website URL',
            jsonSchemaExamples: ['https://www.meta.com'],
          }),
          primary_country_of_operation: Schema.String.annotate({
            description: 'Primary country where the business operates',
            jsonSchemaExamples: ['US'],
          }),
          primary_language: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Primary language used by the business',
              jsonSchemaExamples: ['en_US'],
            }),
          ),
          parent_business_or_brand: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Parent business or brand name',
              jsonSchemaExamples: ['Acme Corporation Ltd'],
            }),
          ),
          supporting_links: Schema.optionalKey(
            Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))))
              .check(Schema.isMinLength(5), Schema.isMaxLength(10))
              .annotate({
                description:
                  'Supporting links that demonstrate business notability (minimum 5, maximum 10)',
                jsonSchemaExamples: [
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
          additional_supporting_information: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1000, {
                expected: 'a string of at most 1000 characters',
              }),
            ).annotate({
              description:
                'Additional information to support the Official Business Account application',
              jsonSchemaExamples: ['Leading provider of innovative business solutions'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OfficialBusinessAccountUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['name_status,code_verification_status'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PhoneNumberInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          connection_status: Schema.optionalKey(WhatsAppBusinessAccountToNumberStatusSchema),
          webhook_url: Schema.optionalKey(
            Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
              description: 'Webhook URL for receiving message notifications',
              jsonSchemaExamples: ['https://your-domain.com/webhook'],
            }),
          ),
          whatsapp_business_api_data: Schema.optionalKey(WhatsAppBusinessApiDataSchema),
          pin: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Two-step verification PIN (can be empty string)',
              jsonSchemaExamples: ['123456'],
            }),
          ),
          search_visibility: Schema.optionalKey(WAAPIBusinessGlobalSearchStateStatusSchema),
          webhook_configuration: Schema.optionalKey(WebhookConfigurationSchema),
          new_display_name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 2, {
                expected: 'a string of at least 2 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 75, {
                expected: 'a string of at most 75 characters',
              }),
            ).annotate({
              description: 'New display name for name verification request',
              jsonSchemaExamples: ['My Business Name'],
            }),
          ),
          username: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Username for the WhatsApp Business Account',
              jsonSchemaExamples: ['mybusiness'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Union([MessageResponseSchema, SuccessResponseSchema])))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDDeregister: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(DeregisterResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDMessageHistory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          message_id: Schema.optionalKey(Schema.String),
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageHistoryResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDRegister: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          messaging_product: Schema.Literal('whatsapp').annotate({
            description: "Must be 'whatsapp' to indicate WhatsApp Business messaging product",
            jsonSchemaExamples: ['whatsapp'],
          }),
          pin: Schema.String.check(
            Schema.isPattern(/^[0-9]{6}$/),
            Schema.makeFilter((input) => [...input].length === 6, {
              expected: 'a string of 6 characters',
            }),
          ).annotate({
            description: '6-digit PIN for two-step verification setup',
            jsonSchemaExamples: ['123456'],
          }),
          backup: Schema.optionalKey(WhatsAppBusinessAccountBackupSchema),
          data_localization_region: Schema.optionalKey(WhatsAppDataLocalizationRegionSchema),
          meta_store_retention_minutes: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(60),
              Schema.isLessThanOrEqualTo(60),
            ).annotate({
              description: 'Message retention period in minutes (deprecated in v21+)',
              jsonSchemaExamples: [60],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsAppBusinessPhoneNumberRegistrationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDRequestCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          code_method: Schema.Literals(['SMS', 'VOICE']).annotate({
            description: 'Method for receiving the verification code',
            jsonSchemaExamples: ['SMS'],
          }),
          language: Schema.String.check(
            Schema.isPattern(/^[a-z]{2}_[A-Z]{2}$/),
            Schema.makeFilter((input) => [...input].length === 5, {
              expected: 'a string of 5 characters',
            }),
          ).annotate({
            description: 'Language locale for the verification message',
            jsonSchemaExamples: ['en_US'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestCodeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.annotate({ jsonSchemaExamples: ['v22.0'] }),
          'Phone-Number-ID': Schema.String.annotate({ jsonSchemaExamples: ['123456789012345'] }),
          include_sip_credentials: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PhoneNumberSettingsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.annotate({ jsonSchemaExamples: ['v22.0'] }),
          'Phone-Number-ID': Schema.String.annotate({ jsonSchemaExamples: ['123456789012345'] }),
          body: Schema.Union([
            CallingSettingsRequestSchema,
            UserIdentityChangeSettingsRequestSchema,
            PayloadEncryptionSettingsRequestSchema,
            StorageConfigurationSettingsRequestSchema,
          ]),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDVerifyCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          code: Schema.String.check(Schema.isPattern(/^[0-9]{6}$/)).annotate({
            description: '6-digit verification code received via SMS or voice',
            jsonSchemaExamples: ['123456'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VerifyCodeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDWhatsappBusinessEncryption: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(Schema.Array(WhatsAppBusinessEncryptionInfoSchema)),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDWhatsappBusinessEncryption: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsAppBusinessEncryptionUploadResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDWhatsappBusinessProfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsAppBusinessProfileResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDWhatsappBusinessProfile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          messaging_product: Schema.Literal('whatsapp').annotate({
            description: 'The messaging service used for the request',
            jsonSchemaExamples: ['whatsapp'],
          }),
          about: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 139, {
                expected: 'a string of at most 139 characters',
              }),
            ).annotate({
              description: "The text to display in business profile's About section",
              jsonSchemaExamples: ['Welcome to our business! We provide excellent service.'],
            }),
          ),
          address: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description: 'The address of the business',
              jsonSchemaExamples: ['123 Business Street, City, State 12345'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description: 'Description of the business',
              jsonSchemaExamples: ['We are a leading provider of quality products and services.'],
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description: 'The contact email address of the business',
              jsonSchemaExamples: ['contact@business.com'],
            }),
          ),
          profile_picture_handle: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The handle of the profile picture generated from Resumable Upload API',
              jsonSchemaExamples: [
                '4:VGVzdC5wbmc=:aW1hZ2UvanBlZw==:ARat4Mt-L09JON3f30SmDkdyPSuyBkDDYiB4TFXuXISjdgHoNp2b7j882_9Jzr2tPrdKxi92UygyVzTivJiOvmebMpZ6MIjTik3gTyI3ZCQAgQ:e:1659995302:2022308451254161:636685196:ARZf1ftR5N6-qSLtklU',
              ],
            }),
          ),
          websites: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
            )
              .check(Schema.isMaxLength(2))
              .annotate({
                description: 'URLs associated with the business',
                jsonSchemaExamples: [
                  ['https://www.business.com', 'https://www.facebook.com/business'],
                ],
              }),
          ),
          vertical: Schema.optionalKey(WhatsAppBusinessVerticalSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsAppBusinessProfileUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDWhatsappCommerceSettings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Phone-Number-ID': Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['527759822865714'] }),
                ),
                is_cart_enabled: Schema.optionalKey(
                  Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                ),
                is_catalog_visible: Schema.optionalKey(
                  Schema.Boolean.annotate({ jsonSchemaExamples: [true] }),
                ),
              }),
            ).annotate({
              jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String,
          'Phone-Number-ID': Schema.String,
          is_cart_enabled: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
          ),
          is_catalog_visible: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['true'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPhoneNumberIDBusinessComplianceInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.optionalKey(Schema.Array(BusinessComplianceInfoSchema)) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDBusinessComplianceInfo: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          messaging_product: Schema.Literal('whatsapp').annotate({
            description: "Messaging product identifier, must be 'whatsapp'",
            jsonSchemaExamples: ['whatsapp'],
          }),
          entity_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 128, {
              expected: 'a string of at most 128 characters',
            }),
          ).annotate({
            description: 'Legal name of the business entity',
            jsonSchemaExamples: ['Lucky Shrub Private Limited'],
          }),
          entity_type: BusinessEntityTypeSchema,
          entity_type_custom: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 1024, {
                expected: 'a string of at most 1024 characters',
              }),
            ).annotate({
              description:
                'Custom entity type description when entity_type is "OTHER". Required for OTHER entity type.',
              jsonSchemaExamples: ['Limited Liability Partnership'],
            }),
          ),
          is_registered: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Whether the business entity is officially registered with regulatory authorities. Can only be used with "OTHER" or "PARTNERSHIP" entity types.',
              jsonSchemaExamples: [true],
            }),
          ),
          grievance_officer_details: GrievanceOfficerUpdateDetailsSchema,
          customer_care_details: CustomerCareUpdateDetailsSchema,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.Boolean.annotate({
            description: 'Indicates whether the compliance information was successfully updated',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionGroupIdInviteLink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String,
          group_id: Schema.String,
          messaging_product: Schema.Literal('whatsapp'),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messaging_product: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
          ),
          invite_link: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Group invite link',
              jsonSchemaExamples: ['https://chat.whatsapp.com/LINK_ID'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionGroupIdInviteLink: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String,
          group_id: Schema.String,
          messaging_product: Schema.Literal('whatsapp'),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messaging_product: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
          ),
          success: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['true'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionGroupIdJoinRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ Version: Schema.String, group_id: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                join_request_id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'Join request ID',
                    jsonSchemaExamples: ['MTY0NjcwNDM1OTU6MTIwMzYzNDA0Njk0MjMzODIw'],
                  }),
                ),
                wa_id: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'WhatsApp user ID',
                    jsonSchemaExamples: ['16505551234'],
                  }),
                ),
                creation_timestamp: Schema.optionalKey(
                  Schema.Number.check(Schema.isInt()).annotate({
                    description: 'Unix timestamp indicating when the join request was created',
                    jsonSchemaExamples: [1755548877],
                  }),
                ),
              }),
            ),
          ),
          paging: Schema.optionalKey(PagingInfoSchema),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionGroupIdJoinRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String,
          group_id: Schema.String,
          messaging_product: Schema.Literal('whatsapp'),
          join_requests: Schema.Array(
            Schema.String.annotate({
              description: 'Join request ID',
              jsonSchemaExamples: ['MTY0NjcwNDM1OTU6MTIwMzYzNDA0Njk0MjMzODIw'],
            }),
          ).annotate({ description: 'Array of join request IDs to approve' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messaging_product: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
          ),
          approved_join_requests: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ description: 'ID of approved join request' })),
          ),
          failed_join_requests: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                join_request_id: Schema.optionalKey(Schema.String),
                errors: Schema.optionalKey(Schema.Array(ErrorSchema)),
              }),
            ),
          ),
          errors: Schema.optionalKey(Schema.Array(ErrorSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionGroupIdJoinRequests: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String,
          group_id: Schema.String,
          messaging_product: Schema.Literal('whatsapp'),
          join_requests: Schema.Array(
            Schema.String.annotate({ description: 'Join request ID' }),
          ).annotate({ description: 'Array of join request IDs to reject' }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          messaging_product: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
          ),
          rejected_join_requests: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ description: 'ID of rejected join request' })),
          ),
          failed_join_requests: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                join_request_id: Schema.optionalKey(Schema.String),
                errors: Schema.optionalKey(Schema.Array(ErrorSchema)),
              }),
            ),
          ),
          errors: Schema.optionalKey(Schema.Array(ErrorSchema)),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionGroupIdParticipants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String,
          group_id: Schema.String,
          messaging_product: Schema.Literal('whatsapp'),
          participants: Schema.Array(
            Schema.Struct({
              user: Schema.String.annotate({
                description: 'WhatsApp user phone number or WhatsApp user ID',
                jsonSchemaExamples: ['+17865347866'],
              }),
            }),
          )
            .check(Schema.isMinLength(1), Schema.isMaxLength(8))
            .annotate({
              description: 'Array of phone numbers or WhatsApp IDs to remove (max 8 participants)',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionGroupIdParticipants: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String,
          group_id: Schema.String,
          messaging_product: Schema.Literal('whatsapp'),
          participants: Schema.Array(
            Schema.Struct({
              user: Schema.String.annotate({
                description: 'WhatsApp user phone number or WhatsApp user ID',
                jsonSchemaExamples: ['+17865347866'],
              }),
            }),
          )
            .check(Schema.isMinLength(1), Schema.isMaxLength(8))
            .annotate({
              description: 'Array of phone numbers or WhatsApp IDs to remove (max 8 participants)',
            }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String,
          group_id: Schema.String,
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(GroupInfoSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String,
          group_id: Schema.String,
          messaging_product: Schema.Literal('whatsapp'),
          subject: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description: 'The new subject for the group',
              jsonSchemaExamples: ['Watch Enthusiasts'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 2048, {
                expected: 'a string of at most 2048 characters',
              }),
            ).annotate({
              description: 'The new description for the group',
              jsonSchemaExamples: [
                'Join our community to discuss the latest timepieces, share watch reviews, and connect with fellow horology enthusiasts.',
              ],
            }),
          ),
          profile_picture_file: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Path to an image file for group profile picture',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionGroupId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ Version: Schema.String, group_id: Schema.String })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionMediaID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String,
          'Media-ID': Schema.String,
          phone_number_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<PHONE_NUMBER_ID>'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file_size: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['303833'] })),
          id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2621233374848975'] }),
          ),
          messaging_product: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['whatsapp'] }),
          ),
          mime_type: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['image/jpeg'] }),
          ),
          sha256: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['<HASH>'] })),
          url: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['<URL>'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionMediaID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String,
          'Media-ID': Schema.String,
          phone_number_id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<PHONE_NUMBER_ID>'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionMediaURL: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Media-URL': Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionMessageHistoryIDEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Message-History-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          status_filter: Schema.optionalKey(WhatsAppMessageDeliveryStatusSchema),
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(MessageHistoryEventsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionMigrationIntentID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Migration-Intent-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsAppBusinessAccountMigrationIntentSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPreVerifiedPhoneNumberID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Pre-Verified-Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PreVerifiedPhoneNumberValidationSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionPreVerifiedPhoneNumberID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Pre-Verified-Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Indicates whether the deletion was successful',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionPreVerifiedPhoneNumberIDPartners: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Pre-Verified-Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsAppBusinessPreVerifiedPhoneNumberPartnersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPreVerifiedPhoneNumberIDRequestCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Pre-Verified-Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          code_method: Schema.Literals(['SMS', 'VOICE']).annotate({
            description: 'Method for receiving the verification code',
            jsonSchemaExamples: ['SMS'],
          }),
          language: Schema.String.check(
            Schema.isPattern(/^[a-z]{2}_[A-Z]{2}$/),
            Schema.makeFilter((input) => [...input].length === 5, {
              expected: 'a string of 5 characters',
            }),
          ).annotate({
            description: 'Language locale for the verification message',
            jsonSchemaExamples: ['en_US'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(RequestCodeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPreVerifiedPhoneNumberIDVerifyCode: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Pre-Verified-Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          code: Schema.String.check(Schema.isPattern(/^[0-9]{6}$/)).annotate({
            description: '6-digit verification code received via SMS or voice',
            jsonSchemaExamples: ['123456'],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(VerifyCodeResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionSolutionIDAccessToken: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Solution-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          business_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsAppBusinessSolutionAccessTokenSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionSolutionIDAcceptDeactivationRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)).annotate({
            jsonSchemaExamples: ['v23.0'],
          }),
          'Solution-ID': Schema.String.annotate({ jsonSchemaExamples: ['12345678901234567'] }),
          fields: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: ['id,name,status,status_for_pending_request'],
            }),
          ),
          body: Schema.Struct({}).annotate({ jsonSchemaExamples: [{}] }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsAppBusinessSolutionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionSolutionIDAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Solution-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          partner_app_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
            description:
              'ID of the partner application accepting the solution invitation.\nThis must match the app ID that received the original invitation.\n',
            jsonSchemaExamples: ['9876543210987654'],
          }),
          log_session_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Optional session identifier for logging and debugging purposes.\nUsed to track the acceptance flow across multiple API calls.\n',
              jsonSchemaExamples: ['session_12345_accept_solution'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsAppBusinessSolutionAcceptResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionSolutionID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Solution-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsAppBusinessSolutionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionSolutionIDRejectDeactivationRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Solution-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(Schema.String),
          reject_deactivation_request: Schema.Boolean.annotate({
            description: 'Set to true to reject the pending deactivation request',
            jsonSchemaExamples: [true],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsAppBusinessSolutionSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionSolutionIDReject: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Solution-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          request_type: Schema.Literals(['PARTNERSHIP_REQUEST', 'DEACTIVATION_REQUEST']).annotate({
            description: 'Type of request being rejected',
            jsonSchemaExamples: ['PARTNERSHIP_REQUEST'],
          }),
          rejection_reason: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({
              description: 'Optional reason for rejecting the request',
              jsonSchemaExamples: ['Partnership terms do not align with our business requirements'],
            }),
          ),
          partner_app_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
              description:
                'The app ID of the requesting partner. Required when request_type is PARTNERSHIP_REQUEST, not used for DEACTIVATION_REQUEST',
              jsonSchemaExamples: ['1234567890123456'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SolutionRejectResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionSolutionIDSendDeactivationRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Solution-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          reason: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({
              description: 'Optional reason for the deactivation request',
              jsonSchemaExamples: ['Solution no longer needed for current business operations'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsAppBusinessSolutionDeactivationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionUserIDAssignedWhatsappBusinessAccounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'User-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssignedAccountsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWhatsAppAccountNumberID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WhatsApp-Account-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsAppAccountNumberSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWhatsAppBusinessAccountIDAssignedUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WhatsApp-Business-Account-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          business: Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.optionalKey(
            Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            ),
          ),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AssignedUsersResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWhatsAppBusinessAccountIDAssignedUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WhatsApp-Business-Account-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionWhatsAppBusinessAccountIDAssignedUsers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WhatsApp-Business-Account-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SuccessResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionPhoneNumberIDConversationalAutomation: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'Phone-Number-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          enable_welcome_message: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({
            description: 'Whether to enable welcome messages for new conversations',
            jsonSchemaExamples: [true],
          }),
          prompts: Schema.Array(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 80, {
                expected: 'a string of at most 80 characters',
              }),
            ).annotate({
              description: 'Individual conversation prompt text',
              jsonSchemaExamples: ['How can I help you today?'],
            }),
          )
            .check(Schema.isMaxLength(3))
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({
              description:
                'List of conversation prompts (ice breakers) to help guide customer interactions',
              jsonSchemaExamples: [
                [
                  'How can I help you today?',
                  'What product are you interested in?',
                  'Do you need support?',
                ],
              ],
            }),
          commands: Schema.Array(BotCommandSchema)
            .check(Schema.isMaxLength(30))
            .pipe(Schema.withDecodingDefault(Effect.succeed([])))
            .annotate({
              description: 'List of bot commands for automated responses',
              jsonSchemaExamples: [
                [
                  { command_name: 'help', command_description: 'Get help with your order' },
                  { command_name: 'status', command_description: 'Check your order status' },
                ],
              ],
            }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationalAutomationResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionBusinessIDExtendedcredits: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Business-ID': Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['1972385232742146'] }),
                ),
                legal_entity_name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Lucky Shrub'] }),
                ),
              }),
            ).annotate({
              jsonSchemaExamples: [[{ id: '1972385232742146', legal_entity_name: 'Lucky Shrub' }]],
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDFlows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'WABA-ID': Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                categories: Schema.optionalKey(
                  Schema.Array(
                    Schema.String.annotate({ jsonSchemaExamples: ['SIGN_UP'] }),
                  ).annotate({ jsonSchemaExamples: [['SIGN_UP']] }),
                ),
                id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['flow-1'] })),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['my first flow'] }),
                ),
                status: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['DRAFT'] }),
                ),
                validation_errors: Schema.optionalKey(
                  Schema.Array(Schema.Unknown).annotate({ jsonSchemaExamples: [[]] }),
                ),
              }),
            ).annotate({
              jsonSchemaExamples: [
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
          paging: Schema.optionalKey(
            Schema.Struct({
              cursors: Schema.optionalKey(
                Schema.Struct({
                  after: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['QVFIUnZAWV...'] }),
                  ),
                  before: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['QVFIUnpKT...'] }),
                  ),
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'WABA-ID': Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['flow-1'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDMigrateFlows: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'WABA-ID': Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          failed_flows: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                error_code: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['4233041'] }),
                ),
                error_message: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'Flows Migration Error: Flow name not found in source WABA.',
                    ],
                  }),
                ),
                source_name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['leadgen'] }),
                ),
              }),
            ).annotate({
              jsonSchemaExamples: [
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
          migrated_flows: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                migrated_id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['dest-flow-1'] }),
                ),
                source_id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['source-flow-1'] }),
                ),
                source_name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['appointment'] }),
                ),
              }),
            ).annotate({
              jsonSchemaExamples: [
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String,
          'Flow-ID': Schema.String,
          fields: Schema.optionalKey(
            Schema.String.annotate({
              jsonSchemaExamples: [
                'id,name,categories,preview,status,validation_errors,json_version,data_api_version,data_channel_uri,health_status,whatsapp_business_account,application',
              ],
            }),
          ),
          date_format: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['U'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          application: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['app-1'] })),
              link: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['https://www.facebook.com/games/?app_id=app-1'],
                }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['My Awesome App'] }),
              ),
            }),
          ),
          categories: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['OTHER'] })).annotate({
              jsonSchemaExamples: [['OTHER']],
            }),
          ),
          data_api_version: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3.0'] }),
          ),
          data_channel_uri: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['https://example.com'] }),
          ),
          health_status: Schema.optionalKey(
            Schema.Struct({
              can_send_message: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['BLOCKED'] }),
              ),
              entities: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    can_send_message: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['AVAILABLE'] }),
                    ),
                    entity_type: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['FLOW'] }),
                    ),
                    errors: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          error_code: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [141006] }),
                          ),
                          error_description: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: [
                                'There is an error with the payment method. This will block business initiated conversations.',
                              ],
                            }),
                          ),
                          possible_solution: Schema.optionalKey(
                            Schema.String.annotate({
                              jsonSchemaExamples: [
                                'There was an error with your payment method. Please add a new payment method to the account.',
                              ],
                            }),
                          ),
                        }),
                      ).annotate({
                        jsonSchemaExamples: [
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
                    id: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['flow-1'] }),
                    ),
                  }),
                ).annotate({
                  jsonSchemaExamples: [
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
          id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['flow-1'] })),
          json_version: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2.1'] })),
          metric: Schema.optionalKey(
            Schema.Struct({
              data_points: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    data: Schema.optionalKey(
                      Schema.Array(
                        Schema.Struct({
                          key: Schema.optionalKey(
                            Schema.String.annotate({ jsonSchemaExamples: ['value'] }),
                          ),
                          value: Schema.optionalKey(
                            Schema.Number.annotate({ jsonSchemaExamples: [138] }),
                          ),
                        }),
                      ).annotate({ jsonSchemaExamples: [[{ key: 'value', value: 138 }]] }),
                    ),
                    timestamp: Schema.optionalKey(
                      Schema.String.annotate({ jsonSchemaExamples: ['2024-01-28T08:00:00+0000'] }),
                    ),
                  }),
                ).annotate({
                  jsonSchemaExamples: [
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
              granularity: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['DAY'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['ENDPOINT_REQUEST_COUNT'] }),
              ),
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['my first flow'] }),
          ),
          preview: Schema.optionalKey(
            Schema.Struct({
              expires_at: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['2023-05-21T11:18:09+0000'] }),
              ),
              preview_url: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: [
                    'https://business.facebook.com/wa/manage/flows/55000..../preview/?token=b9d6.....',
                  ],
                }),
              ),
            }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['DRAFT'] })),
          validation_errors: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({ jsonSchemaExamples: [[]] }),
          ),
          whatsapp_business_account: Schema.optionalKey(
            Schema.Struct({
              business_type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['ent'] }),
              ),
              id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['waba-1'] })),
              message_template_namespace: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['namespace-1'] }),
              ),
              name: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['My Awesome WABA'] }),
              ),
              timezone_id: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['54'] }),
              ),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionFlowID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Flow-ID': Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionFlowID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Flow-ID': Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionFlowIDAssets: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Flow-ID': Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                asset_type: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['FLOW_JSON'] }),
                ),
                download_url: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'https://scontent.xx.fbcdn.net/m1/v/t0.57323-24/An_Hq0jnfJ...',
                    ],
                  }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['flow.json'] }),
                ),
              }),
            ).annotate({
              jsonSchemaExamples: [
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
          paging: Schema.optionalKey(
            Schema.Struct({
              cursors: Schema.optionalKey(
                Schema.Struct({
                  after: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['QVFIU...'] }),
                  ),
                  before: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['QVFIU...'] }),
                  ),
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Flow-ID': Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
          validation_errors: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                column_end: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [30] }),
                ),
                column_start: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [17] }),
                ),
                error: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['INVALID_PROPERTY'] }),
                ),
                error_type: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['JSON_SCHEMA_ERROR'] }),
                ),
                line_end: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [46] })),
                line_start: Schema.optionalKey(
                  Schema.Number.annotate({ jsonSchemaExamples: [46] }),
                ),
                message: Schema.optionalKey(
                  Schema.String.annotate({
                    jsonSchemaExamples: [
                      'The property "initial-text" cannot be specified at "$root/screens/0/layout/children/2/children/0".',
                    ],
                  }),
                ),
              }),
            ).annotate({
              jsonSchemaExamples: [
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
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Flow-ID': Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionFlowIDDeprecate: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, 'Flow-ID': Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDInProgressOnbehalfRequest: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InProgressOnBehalfRequestResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionOBOMobilityIntentID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String,
          'OBO-Mobility-Intent-ID': Schema.String,
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OBOMobilityIntentNodeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDOboMobilityIntent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String,
          'WABA-ID': Schema.String,
          solution_id: Schema.String.annotate({
            description: 'Unique identifier for the WhatsApp Business Solution',
            jsonSchemaExamples: ['2345678901234567'],
          }),
          intent_type: MobilityIntentTypeSchema,
          target_solution_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Target solution ID for mobility operations (required for transfers)',
              jsonSchemaExamples: ['3456789012345678'],
            }),
          ),
          mobility_reason: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({
              description: 'Reason for the mobility intent',
              jsonSchemaExamples: ['Transferring account management to new solution provider'],
            }),
          ),
          scheduled_execution_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Scheduled time for mobility execution (ISO 8601 format)',
              jsonSchemaExamples: ['2024-12-01T10:00:00Z'],
            }),
          ),
          metadata: Schema.optionalKey(
            Schema.Unknown.annotate({
              description: 'Additional metadata for the mobility operation',
              jsonSchemaExamples: [
                {
                  partner_approval_id: 'approval_123456',
                  business_justification: 'Business restructuring',
                },
              ],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OBOMobilityIntentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDPhoneNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(Schema.String),
          filtering: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Literals([
              'creation_time.asc',
              'creation_time.desc',
              'last_onboarded_time.asc',
              'last_onboarded_time.desc',
            ]),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsAppBusinessAccountPhoneNumbersConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDPhoneNumbers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          phone_number: Schema.String.check(Schema.isPattern(/^[1-9][0-9]{6,14}$/)).annotate({
            description: 'Phone number in E.164 format without the + prefix',
            jsonSchemaExamples: ['16315551000'],
          }),
          verified_name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 2, {
              expected: 'a string of at least 2 characters',
            }),
            Schema.makeFilter((input) => [...input].length <= 75, {
              expected: 'a string of at most 75 characters',
            }),
          ).annotate({
            description: 'Business name to be verified for this phone number',
            jsonSchemaExamples: ['My Business Name'],
          }),
          cc: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]{1,3}$/)).annotate({
              description: 'Country code for the phone number',
              jsonSchemaExamples: ['1'],
            }),
          ),
          migrate_phone_number: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(false)),
          ).annotate({ description: 'Whether this is a phone number migration from on-premises' }),
          preverified_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Pre-verified phone number ID for BSP scenarios',
              jsonSchemaExamples: ['preverified_12345'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PhoneNumberCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(Schema.String),
          filtering: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Literals([
              'created_time.asc',
              'created_time.desc',
              'updated_time.asc',
              'updated_time.desc',
            ]),
          ),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsAppBusinessAccountSchedulesConnectionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDSchedules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          name: Schema.String.check(
            Schema.makeFilter((input) => [...input].length >= 1, {
              expected: 'a string of at least 1 character',
            }),
            Schema.makeFilter((input) => [...input].length <= 100, {
              expected: 'a string of at most 100 characters',
            }),
          ).annotate({
            description: 'Human-readable name for the schedule',
            jsonSchemaExamples: ['Business Hours Schedule'],
          }),
          schedule_type: WhatsAppScheduleTypeSchema,
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({
              description: 'Optional description of the schedule purpose',
              jsonSchemaExamples: ['Automated responses during business hours'],
            }),
          ),
          start_time: Schema.String.check(
            Schema.isPattern(
              /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
            ),
          ).annotate({
            description: 'Schedule start time in HH:MM format',
            jsonSchemaExamples: ['09:00'],
          }),
          end_time: Schema.String.check(
            Schema.isPattern(
              /^(?:[01]\d|2[0-3]):[0-5]\d(?::[0-5]\d(?:\.\d+)?)?(?:Z|[+-](?:[01]\d|2[0-3]):[0-5]\d)?$/,
            ),
          ).annotate({
            description: 'Schedule end time in HH:MM format',
            jsonSchemaExamples: ['17:00'],
          }),
          timezone: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('UTC'))).annotate({
            description: 'Timezone identifier for the schedule',
            jsonSchemaExamples: ['America/New_York'],
          }),
          days_of_week: Schema.optionalKey(
            Schema.Array(DayOfWeekSchema).annotate({
              description: 'Days of the week when the schedule is active',
              jsonSchemaExamples: [['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY']],
            }),
          ),
          is_active: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(true))).annotate(
            { description: 'Whether the schedule should be active upon creation' },
          ),
          recurrence_pattern: Schema.optionalKey(RecurrencePatternSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ScheduleCreateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDSetOboMobilityIntent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          waba_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
            description: 'WhatsApp Business Account ID for which to set OBO mobility intent',
            jsonSchemaExamples: ['1234567890123456'],
          }),
          solution_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
              description: 'Unique identifier for the Multi-Partner Solution',
              jsonSchemaExamples: ['2345678901234567'],
            }),
          ),
          app_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
              description: 'Application ID requesting OBO mobility intent',
              jsonSchemaExamples: ['3456789012345678'],
            }),
          ),
          actor_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
              description: 'Actor ID performing the OBO mobility intent operation',
              jsonSchemaExamples: ['4567890123456789'],
            }),
          ),
          client_mutation_id: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 255, {
                expected: 'a string of at most 255 characters',
              }),
            ).annotate({
              description: 'Client-provided mutation identifier for request tracking',
              jsonSchemaExamples: ['obo_mobility_intent_mutation_123'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SetOBOMobilityIntentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDSetSolutionMigrationIntent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          solution_id: Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
            description: 'Unique identifier for the Multi-Partner Solution',
            jsonSchemaExamples: ['1234567890123456'],
          }),
          migration_intent: SolutionMigrationIntentSchema,
          target_solution_id: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^[0-9]+$/)).annotate({
              description:
                'Target solution ID for migration (required for certain migration intents)',
              jsonSchemaExamples: ['2345678901234567'],
            }),
          ),
          migration_reason: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({
              description: 'Reason for the migration intent',
              jsonSchemaExamples: ['Migrating to new solution provider for enhanced features'],
            }),
          ),
          scheduled_migration_time: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Scheduled time for migration execution (ISO 8601 format)',
              jsonSchemaExamples: ['2024-12-01T10:00:00Z'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SetSolutionMigrationIntentResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDSolutions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SolutionsListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDSubscribedApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscribedAppsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAIDSubscribedApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          override_callback_uri: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom webhook callback URL to override app default',
              jsonSchemaExamples: ['https://your-webhook-endpoint.com/webhook'],
            }),
          ),
          verify_token: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Verification token for webhook security',
              jsonSchemaExamples: ['YOUR_VERIFY_TOKEN_PLACEHOLDER'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionWABAIDSubscribedApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(SubscriptionResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionTEMPLATEID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ Version: Schema.String, TEMPLATE_ID: Schema.String }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MARKETING'] }),
          ),
          components: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                buttons: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      text: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Stop promotions'] }),
                      ),
                      type: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['QUICK_REPLY'] }),
                      ),
                    }),
                  ).annotate({
                    jsonSchemaExamples: [[{ text: 'Stop promotions', type: 'QUICK_REPLY' }]],
                  }),
                ),
                example: Schema.optionalKey(
                  Schema.Struct({
                    body_text: Schema.optionalKey(
                      Schema.Array(
                        Schema.Array(
                          Schema.String.annotate({ jsonSchemaExamples: ['Mark'] }),
                        ).annotate({ jsonSchemaExamples: [['Mark', 'FALL25']] }),
                      ).annotate({ jsonSchemaExamples: [[['Mark', 'FALL25']]] }),
                    ),
                  }),
                ),
                format: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['TEXT'] }),
                ),
                text: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Fall Sale'] }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['HEADER'] }),
                ),
              }),
            ).annotate({
              jsonSchemaExamples: [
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
          id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['920070352646140'] }),
          ),
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en_US'] })),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023_april_promo'] }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['APPROVED'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionTEMPLATEID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String,
          TEMPLATE_ID: Schema.String,
          category: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MARKETING'] }),
          ),
          components: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                buttons: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      text: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Stop promotions'] }),
                      ),
                      type: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['QUICK_REPLY'] }),
                      ),
                    }),
                  ).annotate({
                    jsonSchemaExamples: [[{ text: 'Stop promotions', type: 'QUICK_REPLY' }]],
                  }),
                ),
                example: Schema.optionalKey(
                  Schema.Struct({
                    body_text: Schema.optionalKey(
                      Schema.Array(
                        Schema.Array(
                          Schema.String.annotate({ jsonSchemaExamples: ['Mark'] }),
                        ).annotate({ jsonSchemaExamples: [['Mark', 'FALL25']] }),
                      ).annotate({ jsonSchemaExamples: [[['Mark', 'FALL25']]] }),
                    ),
                  }),
                ),
                format: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['TEXT'] }),
                ),
                text: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Fall Sale'] }),
                ),
                type: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['HEADER'] }),
                ),
              }),
            ).annotate({
              jsonSchemaExamples: [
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
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en_US'] })),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['2023_april_promo'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDMessageTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String,
          'WABA-ID': Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<TEMPLATE_NAME>'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          data: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                category: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['MARKETING'] }),
                ),
                components: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      buttons: Schema.optionalKey(
                        Schema.Array(
                          Schema.Struct({
                            text: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['Stop promotions'] }),
                            ),
                            type: Schema.optionalKey(
                              Schema.String.annotate({ jsonSchemaExamples: ['QUICK_REPLY'] }),
                            ),
                          }),
                        ).annotate({
                          jsonSchemaExamples: [[{ text: 'Stop promotions', type: 'QUICK_REPLY' }]],
                        }),
                      ),
                      example: Schema.optionalKey(
                        Schema.Struct({
                          body_text: Schema.optionalKey(
                            Schema.Array(
                              Schema.Array(
                                Schema.String.annotate({ jsonSchemaExamples: ['Mark'] }),
                              ).annotate({ jsonSchemaExamples: [['Mark', 'FALL25']] }),
                            ).annotate({ jsonSchemaExamples: [[['Mark', 'FALL25']]] }),
                          ),
                        }),
                      ),
                      format: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['TEXT'] }),
                      ),
                      text: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Fall Sale'] }),
                      ),
                      type: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['HEADER'] }),
                      ),
                    }),
                  ).annotate({
                    jsonSchemaExamples: [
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
                id: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['920070352646140'] }),
                ),
                language: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['en_US'] }),
                ),
                name: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2023_april_promo'] }),
                ),
                status: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['REJECTED'] }),
                ),
              }),
            ).annotate({
              jsonSchemaExamples: [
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
          paging: Schema.optionalKey(
            Schema.Struct({
              cursors: Schema.optionalKey(
                Schema.Struct({
                  after: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MjQZD'] }),
                  ),
                  before: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['MAZDZD'] }),
                  ),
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String,
          'WABA-ID': Schema.String,
          category: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['MARKETING'] }),
          ),
          components: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                buttons: Schema.optionalKey(
                  Schema.Array(
                    Schema.Struct({
                      flow_action: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['navigate'] }),
                      ),
                      flow_id: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['{{Flow-ID}}'] }),
                      ),
                      navigate_screen: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['<SCREEN_ID>'] }),
                      ),
                      text: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Check out this offer!'] }),
                      ),
                      type: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['FLOW'] }),
                      ),
                    }),
                  ).annotate({
                    jsonSchemaExamples: [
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
                text: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Check out this new offer'] }),
                ),
                type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['body'] })),
              }),
            ).annotate({
              jsonSchemaExamples: [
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
          language: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en_US'] })),
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<TEMPLATE_NAME>'] }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          category: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['AUTHENTICATION'] }),
          ),
          id: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['1473688840035974'] }),
          ),
          status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['APPROVED'] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteVersionWABAIDMessageTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String,
          'WABA-ID': Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<TEMPLATE_NAME>'] }),
          ),
          hsm_id: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['<HSM_ID>'] })),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAIDActivities: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(Schema.String),
          limit: Schema.Number.check(
            Schema.isInt(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(100),
          ).pipe(Schema.withDecodingDefault(Effect.succeed(25))),
          after: Schema.optionalKey(Schema.String),
          before: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(Schema.String),
          until: Schema.optionalKey(Schema.String),
          activity_type: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ActivityListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABAID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsAppBusinessAccountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWABAID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          name: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 100, {
                expected: 'a string of at most 100 characters',
              }),
            ).annotate({
              description: 'Updated name for the WhatsApp Business Account',
              jsonSchemaExamples: ['Updated Business Name'],
            }),
          ),
          timezone_id: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Updated timezone identifier for the WhatsApp Business Account',
              jsonSchemaExamples: ['2'],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          success: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWABABotID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WABA-Bot-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsAppBusinessBotSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getVersionWhatsAppBusinessProfileID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WhatsApp-Business-Profile-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          fields: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsAppBusinessProfileNodeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postVersionWhatsAppBusinessProfileID: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          Version: Schema.String.check(Schema.isPattern(/^v[0-9]+\.[0-9]+$/)),
          'WhatsApp-Business-Profile-ID': Schema.String.check(Schema.isPattern(/^[0-9]+$/)),
          messaging_product: Schema.Literal('whatsapp').annotate({
            description: 'The messaging service used for the request',
            jsonSchemaExamples: ['whatsapp'],
          }),
          about: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 139, {
                expected: 'a string of at most 139 characters',
              }),
            ).annotate({
              description: "The text to display in business profile's About section",
              jsonSchemaExamples: ['Welcome to our business! We provide excellent service.'],
            }),
          ),
          address: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description: 'The address of the business',
              jsonSchemaExamples: ['123 Business Street, City, State 12345'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length <= 256, {
                expected: 'a string of at most 256 characters',
              }),
            ).annotate({
              description: 'Description of the business',
              jsonSchemaExamples: ['We are a leading provider of quality products and services.'],
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
              Schema.makeFilter((input) => [...input].length <= 128, {
                expected: 'a string of at most 128 characters',
              }),
            ).annotate({
              description: 'The contact email address of the business',
              jsonSchemaExamples: ['contact@business.com'],
            }),
          ),
          profile_picture_handle: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The handle of the profile picture generated from Resumable Upload API',
              jsonSchemaExamples: [
                '4:VGVzdC5wbmc=:aW1hZ2UvanBlZw==:ARat4Mt-L09JON3f30SmDkdyPSuyBkDDYiB4TFXuXISjdgHoNp2b7j882_9Jzr2tPrdKxi92UygyVzTivJiOvmebMpZ6MIjTik3gTyI3ZCQAgQ:e:1659995302:2022308451254161:636685196:ARZf1ftR5N6-qSLtklU',
              ],
            }),
          ),
          websites: Schema.optionalKey(
            Schema.Array(
              Schema.String.check(
                Schema.makeFilter((input) => URL.canParse(input)),
                Schema.makeFilter((input) => [...input].length <= 256, {
                  expected: 'a string of at most 256 characters',
                }),
              ),
            )
              .check(Schema.isMaxLength(2))
              .annotate({
                description: 'URLs associated with the business',
                jsonSchemaExamples: [
                  ['https://www.business.com', 'https://www.facebook.com/business'],
                ],
              }),
          ),
          vertical: Schema.optionalKey(WhatsAppBusinessVerticalSchema),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WhatsAppBusinessProfileUpdateResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
