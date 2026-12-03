import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema, SchemaGetter, SchemaIssue } from 'effect'
import {
  AccountDetailSchema,
  AccountShowResponseSchema,
  AccountSummarySchema,
  AgentBotSchema,
  AgentConversationMetricsSchema,
  AgentSchema,
  AgentSummarySchema,
  ArticleSchema,
  AuditLogSchema,
  AutomationRuleSchema,
  BrandedEmailLayoutSchema,
  CampaignFieldsSchema,
  CampaignSchema,
  CannedResponseSchema,
  CategorySchema,
  ChannelSummarySchema,
  ContactBaseSchema,
  ContactConversationsResponseSchema,
  ContactInboxesSchema,
  ContactLabelsSchema,
  ContactSchema,
  ContactShowResponseSchema,
  ContactableInboxesResponseSchema,
  ContactsListResponseSchema,
  ConversationLabelsSchema,
  ConversationListSchema,
  ConversationSchema,
  ConversationShowSchema,
  CustomAttributeSchema,
  CustomFilterSchema,
  ExtendedContactSchema,
  FirstResponseTimeDistributionSchema,
  GenericIdSchema,
  InboxCreateApiChannelPayloadSchema,
  InboxCreateEmailChannelPayloadSchema,
  InboxCreateLineChannelPayloadSchema,
  InboxCreateSmsChannelPayloadSchema,
  InboxCreateTelegramChannelPayloadSchema,
  InboxCreateWebWidgetChannelPayloadSchema,
  InboxCreateWhatsappChannelPayloadSchema,
  InboxLabelMatrixSchema,
  InboxSchema,
  InboxSummarySchema,
  InboxUpdateApiChannelPayloadSchema,
  InboxUpdateEmailChannelPayloadSchema,
  InboxUpdateLineChannelPayloadSchema,
  InboxUpdateSmsChannelPayloadSchema,
  InboxUpdateTelegramChannelPayloadSchema,
  InboxUpdateWebWidgetChannelPayloadSchema,
  InboxUpdateWhatsappChannelPayloadSchema,
  IntegrationsAppSchema,
  IntegrationsHookSchema,
  LabelSchema,
  MessageSchema,
  OutgoingMessagesCountSchema,
  PortalItemSchema,
  PortalSchema,
  PortalSingleSchema,
  ReportingEventSchema,
  ReportingEventsListResponseSchema,
  TeamSchema,
  TeamSummarySchema,
  UserSchema,
  WebhookSchema,
} from '../components'

const t = initTRPC.create()

export const apiRouter = t.router({
  getApiV1AccountsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(AccountShowResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name of the account',
              jsonSchemaExamples: ['My Account'],
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The locale of the account',
              jsonSchemaExamples: ['en'],
            }),
          ),
          domain: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The domain of the account',
              jsonSchemaExamples: ['example.com'],
            }),
          ),
          support_email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The support email of the account',
              jsonSchemaExamples: ['support@example.com'],
            }),
          ),
          auto_resolve_after: Schema.optionalKey(
            Schema.NullOr(
              Schema.Number.check(
                Schema.isInt(),
                Schema.isGreaterThanOrEqualTo(10),
                Schema.isLessThanOrEqualTo(1439856),
              ),
            ).annotate({
              description: 'Auto resolve conversations after specified minutes',
              jsonSchemaExamples: [1440],
            }),
          ),
          auto_resolve_message: Schema.optionalKey(
            Schema.NullOr(Schema.String).annotate({
              description: 'Message to send when auto resolving',
              jsonSchemaExamples: [
                'This conversation has been automatically resolved due to inactivity',
              ],
            }),
          ),
          auto_resolve_ignore_waiting: Schema.optionalKey(
            Schema.NullOr(Schema.Boolean).annotate({
              description: 'Whether to ignore waiting conversations for auto resolve',
              jsonSchemaExamples: [false],
            }),
          ),
          industry: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Industry type',
              jsonSchemaExamples: ['Technology'],
            }),
          ),
          company_size: Schema.optionalKey(
            Schema.String.annotate({ description: 'Company size', jsonSchemaExamples: ['50-100'] }),
          ),
          timezone: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Account timezone',
              jsonSchemaExamples: ['UTC'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountDetailSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdAuditLogs: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          q: Schema.optionalKey(Schema.String),
          types: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['Inbox'] })),
          ),
          since: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1755388800] }),
          ),
          until: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1755993599] }),
          ),
          sort: Schema.Literals(['desc', 'asc']).pipe(
            Schema.withDecodingDefault(Effect.succeed('desc')),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          per_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Number of items per page',
              jsonSchemaExamples: [25],
            }),
          ),
          total_entries: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Total number of audit log entries',
              jsonSchemaExamples: [150],
            }),
          ),
          current_page: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Current page number',
              jsonSchemaExamples: [1],
            }),
          ),
          audit_logs: Schema.optionalKey(
            Schema.Array(AuditLogSchema).annotate({ description: 'Array of audit log entries' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdAgentBots: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(AgentBotSchema).annotate({ description: 'Array of agent bots' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdAgentBots: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the agent bot',
              jsonSchemaExamples: ['My Agent Bot'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the agent bot',
              jsonSchemaExamples: ['This is a sample agent bot'],
            }),
          ),
          outgoing_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The webhook URL for the bot',
              jsonSchemaExamples: ['https://example.com/webhook'],
            }),
          ),
          avatar: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description: 'Send the form data with the avatar image binary or use the avatar_url',
            }),
          ),
          avatar_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The url to a jpeg, png file for the agent bot avatar',
              jsonSchemaExamples: ['https://example.com/avatar.png'],
            }),
          ),
          bot_type: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The type of the bot (0 for webhook)',
              jsonSchemaExamples: [0],
            }),
          ),
          bot_config: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'The configuration for the bot',
              jsonSchemaExamples: [{}],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentBotSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdAgentBotsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentBotSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdAgentBotsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdAgentBotsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the agent bot',
              jsonSchemaExamples: ['My Agent Bot'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the agent bot',
              jsonSchemaExamples: ['This is a sample agent bot'],
            }),
          ),
          outgoing_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The webhook URL for the bot',
              jsonSchemaExamples: ['https://example.com/webhook'],
            }),
          ),
          avatar: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description: 'Send the form data with the avatar image binary or use the avatar_url',
            }),
          ),
          avatar_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The url to a jpeg, png file for the agent bot avatar',
              jsonSchemaExamples: ['https://example.com/avatar.png'],
            }),
          ),
          bot_type: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The type of the bot (0 for webhook)',
              jsonSchemaExamples: [0],
            }),
          ),
          bot_config: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'The configuration for the bot',
              jsonSchemaExamples: [{}],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentBotSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdAgents: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(AgentSchema).annotate({ description: 'Array of all active agents' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdAgents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          name: Schema.String.annotate({
            description: 'Full Name of the agent',
            jsonSchemaExamples: ['John Doe'],
          }),
          email: Schema.String.annotate({
            description: 'Email of the Agent',
            jsonSchemaExamples: ['john.doe@acme.inc'],
          }),
          role: Schema.Literals(['agent', 'administrator']).annotate({
            description: 'Whether its administrator or agent',
            jsonSchemaExamples: ['agent'],
          }),
          availability: Schema.optionalKey(
            Schema.Literals(['online', 'busy', 'offline']).annotate({
              description: 'The configured availability of the agent.',
              jsonSchemaExamples: ['online'],
            }),
          ),
          auto_offline: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the agent is automatically marked offline when they are away.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdAgentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdAgentsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          role: Schema.Literals(['agent', 'administrator']).annotate({
            description: 'Whether its administrator or agent',
            jsonSchemaExamples: ['agent'],
          }),
          availability: Schema.optionalKey(
            Schema.Literals(['online', 'busy', 'offline']).annotate({
              description: 'The configured availability of the agent.',
              jsonSchemaExamples: ['online'],
            }),
          ),
          auto_offline: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the agent is automatically marked offline when they are away.',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCannedResponses: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(CannedResponseSchema).annotate({
          description: 'Array of all canned responses',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdCannedResponses: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          content: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Message content for canned response',
              jsonSchemaExamples: ['Hello, {{contact.name}}! Welcome to our service.'],
            }),
          ),
          short_code: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Short Code for quick access of the canned response',
              jsonSchemaExamples: ['welcome'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CannedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdCannedResponsesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdCannedResponsesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          content: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Message content for canned response',
              jsonSchemaExamples: ['Hello, {{contact.name}}! Welcome to our service.'],
            }),
          ),
          short_code: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Short Code for quick access of the canned response',
              jsonSchemaExamples: ['welcome'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CannedResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCustomAttributeDefinitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          attribute_model: Schema.Literals(['0', '1']),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(CustomAttributeSchema).annotate({
          description: 'Array of all custom attributes',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdCustomAttributeDefinitions: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          attribute_display_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Attribute display name',
              jsonSchemaExamples: ['Custom Attribute'],
            }),
          ),
          attribute_display_type: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Attribute display type (text- 0, number- 1, currency- 2, percent- 3, link- 4, date- 5, list- 6, checkbox- 7)',
              jsonSchemaExamples: [0],
            }),
          ),
          attribute_description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Attribute description',
              jsonSchemaExamples: ['This is a custom attribute'],
            }),
          ),
          attribute_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Attribute unique key value',
              jsonSchemaExamples: ['custom_attribute'],
            }),
          ),
          attribute_values: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Attribute values',
              jsonSchemaExamples: [['value1', 'value2']],
            }),
          ),
          attribute_model: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Attribute type(conversation_attribute- 0, contact_attribute- 1)',
              jsonSchemaExamples: [0],
            }),
          ),
          regex_pattern: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Regex pattern (Only applicable for type- text). The regex pattern is used to validate the attribute value(s).',
              jsonSchemaExamples: ['^[a-zA-Z0-9]+$'],
            }),
          ),
          regex_cue: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Regex cue message (Only applicable for type- text). The cue message is shown when the regex pattern is not matched.',
              jsonSchemaExamples: ['Please enter a valid value'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomAttributeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCustomAttributeDefinitionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomAttributeSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdCustomAttributeDefinitionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdCustomAttributeDefinitionsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          attribute_display_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Attribute display name',
              jsonSchemaExamples: ['Custom Attribute'],
            }),
          ),
          attribute_display_type: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Attribute display type (text- 0, number- 1, currency- 2, percent- 3, link- 4, date- 5, list- 6, checkbox- 7)',
              jsonSchemaExamples: [0],
            }),
          ),
          attribute_description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Attribute description',
              jsonSchemaExamples: ['This is a custom attribute'],
            }),
          ),
          attribute_key: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Attribute unique key value',
              jsonSchemaExamples: ['custom_attribute'],
            }),
          ),
          attribute_values: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'Attribute values',
              jsonSchemaExamples: [['value1', 'value2']],
            }),
          ),
          attribute_model: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Attribute type(conversation_attribute- 0, contact_attribute- 1)',
              jsonSchemaExamples: [0],
            }),
          ),
          regex_pattern: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Regex pattern (Only applicable for type- text). The regex pattern is used to validate the attribute value(s).',
              jsonSchemaExamples: ['^[a-zA-Z0-9]+$'],
            }),
          ),
          regex_cue: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Regex cue message (Only applicable for type- text). The cue message is shown when the regex pattern is not matched.',
              jsonSchemaExamples: ['Please enter a valid value'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomAttributeSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          sort: Schema.optionalKey(
            Schema.Literals([
              'name',
              'email',
              'phone_number',
              'last_activity_at',
              '-name',
              '-email',
              '-phone_number',
              '-last_activity_at',
            ]),
          ),
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdContacts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          inbox_id: Schema.Number.annotate({
            description: 'ID of the inbox to which the contact belongs',
            jsonSchemaExamples: [1],
          }),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'name of the contact',
              jsonSchemaExamples: ['Alice'],
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'email of the contact',
              jsonSchemaExamples: ['alice@acme.inc'],
            }),
          ),
          blocked: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'whether the contact is blocked or not',
              jsonSchemaExamples: [false],
            }),
          ),
          phone_number: Schema.optionalKey(
            Schema.String.annotate({
              description: 'phone number of the contact',
              jsonSchemaExamples: ['+123456789'],
            }),
          ),
          avatar: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description: 'Send the form data with the avatar image binary or use the avatar_url',
            }),
          ),
          avatar_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The url to a jpeg, png file for the contact avatar',
              jsonSchemaExamples: ['https://example.com/avatar.png'],
            }),
          ),
          identifier: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A unique identifier for the contact in external system',
              jsonSchemaExamples: ['1234567890'],
            }),
          ),
          additional_attributes: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'An object where you can store additional attributes for contact. example {"type":"customer", "age":30}',
              jsonSchemaExamples: [{ type: 'customer', age: 30 }],
            }),
          ),
          custom_attributes: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'An object where you can store custom attributes for contact. example {"type":"customer", "age":30}, this should have a valid custom attribute definition.',
              jsonSchemaExamples: [{}],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ExtendedContactSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdContactsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()), id: Schema.Number }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactShowResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AccountsAccountIdContactsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          id: Schema.Number,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'name of the contact',
              jsonSchemaExamples: ['Alice'],
            }),
          ),
          email: Schema.optionalKey(
            Schema.String.annotate({
              description: 'email of the contact',
              jsonSchemaExamples: ['alice@acme.inc'],
            }),
          ),
          blocked: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'whether the contact is blocked or not',
              jsonSchemaExamples: [false],
            }),
          ),
          phone_number: Schema.optionalKey(
            Schema.String.annotate({
              description: 'phone number of the contact',
              jsonSchemaExamples: ['+123456789'],
            }),
          ),
          avatar: Schema.optionalKey(
            Schema.instanceOf(File).annotate({
              description: 'Send the form data with the avatar image binary or use the avatar_url',
            }),
          ),
          avatar_url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The url to a jpeg, png file for the contact avatar',
              jsonSchemaExamples: ['https://example.com/avatar.png'],
            }),
          ),
          identifier: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A unique identifier for the contact in external system',
              jsonSchemaExamples: ['1234567890'],
            }),
          ),
          additional_attributes: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'An object where you can store additional attributes for contact. example {"type":"customer", "age":30}',
              jsonSchemaExamples: [{ type: 'customer', age: 30 }],
            }),
          ),
          custom_attributes: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'An object where you can store custom attributes for contact. example {"type":"customer", "age":30}, this should have a valid custom attribute definition.',
              jsonSchemaExamples: [{}],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdContactsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()), id: Schema.Number }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdContactsIdConversations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()), id: Schema.Number }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactConversationsResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdContactsIdLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()), id: Schema.Number }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactLabelsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdContactsIdLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          id: Schema.Number,
          labels: Schema.Array(Schema.String).annotate({
            description: 'Array of labels (comma-separated strings)',
            jsonSchemaExamples: [['support', 'billing']],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactLabelsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdContactsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          q: Schema.optionalKey(Schema.String),
          sort: Schema.optionalKey(
            Schema.Literals([
              'name',
              'email',
              'phone_number',
              'last_activity_at',
              '-name',
              '-email',
              '-phone_number',
              '-last_activity_at',
            ]),
          ),
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdContactsFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          page: Schema.optionalKey(Schema.Number),
          payload: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                attribute_key: Schema.optionalKey(
                  Schema.String.annotate({ description: 'filter attribute name' }),
                ),
                filter_operator: Schema.optionalKey(
                  Schema.Literals([
                    'equal_to',
                    'not_equal_to',
                    'contains',
                    'does_not_contain',
                  ]).annotate({ description: 'filter operator name' }),
                ),
                values: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'array of the attribute values to filter',
                  }),
                ),
                timezone: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'IANA timezone for created_at and last_activity_at date comparisons, including days_before. Omit to retain UTC behavior. Date-only custom attributes are not converted.',
                    jsonSchemaExamples: ['America/Sao_Paulo'],
                  }),
                ),
                query_operator: Schema.optionalKey(
                  Schema.Literals(['AND', 'OR']).annotate({ description: 'query operator name' }),
                ),
              }),
            ).annotate({
              jsonSchemaExamples: [
                [
                  {
                    attribute_key: 'name',
                    filter_operator: 'equal_to',
                    values: ['en'],
                    query_operator: 'AND',
                  },
                  {
                    attribute_key: 'country_code',
                    filter_operator: 'equal_to',
                    values: ['us'],
                    query_operator: null,
                  },
                ],
              ],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactsListResponseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdContactsIdContactInboxes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          id: Schema.Number,
          inbox_id: Schema.Number.annotate({
            description: 'The ID of the inbox',
            jsonSchemaExamples: [1],
          }),
          source_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'Contact Inbox Source Id' }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactInboxesSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdContactsIdContactableInboxes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()), id: Schema.Number }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactableInboxesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdDataExports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          column_names: Schema.Array(Schema.String)
            .pipe(
              Schema.withDecodingDefault(
                Effect.succeed(['id', 'name', 'email', 'phone_number', 'labels']),
              ),
            )
            .annotate({
              description:
                'Contact column names to export. Omitted or empty uses the default columns.',
            }),
          payload: Schema.optionalKey(
            Schema.Array(
              Schema.StructWithRest(
                Schema.Struct({
                  attribute_key: Schema.String,
                  attribute_model: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  filter_operator: Schema.String,
                  query_operator: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  custom_attribute_type: Schema.optionalKey(Schema.NullOr(Schema.String)),
                  values: Schema.Array(
                    Schema.Union([Schema.String, Schema.Number, Schema.Boolean]),
                  ).annotate({
                    description:
                      'Values must match the selected attribute and operator; text attributes require strings.',
                  }),
                  timezone: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'IANA timezone for date filters. Omit to use UTC.',
                    }),
                  ),
                }),
                [Schema.Record(Schema.String, Schema.Unknown)],
              ).check(
                Schema.makeFilter((input) =>
                  Object.keys(input).every((key) =>
                    [
                      'attribute_key',
                      'attribute_model',
                      'filter_operator',
                      'query_operator',
                      'custom_attribute_type',
                      'values',
                      'timezone',
                    ].includes(key),
                  ),
                ),
              ),
            ).annotate({
              description:
                'Contact filters, using the same format as POST /contacts/filter. A non-empty payload takes precedence over label.',
            }),
          ),
          label: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'An existing account label to select contacts when payload is absent or empty. Empty selects all resolved contacts.',
            }),
          ),
          scope_name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Display name for the selection. Does not filter contacts.',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.String.annotate({ jsonSchemaExamples: ['Contacts - 2026-11-09'] }),
          data_type: Schema.Literal('contacts'),
          status: Schema.Literals(['pending', 'processing', 'completed', 'failed']),
          export_options: Schema.Struct({}).annotate({
            description:
              'Validated body options with default columns filled in and duplicate columns removed.',
          }),
          processed_records: Schema.Number.check(Schema.isInt()),
          total_records: Schema.optionalKey(Schema.NullOr(Schema.Number.check(Schema.isInt()))),
          error_message: Schema.optionalKey(Schema.NullOr(Schema.String)),
          initiated_by: Schema.optionalKey(
            Schema.NullOr(
              Schema.Struct({
                id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
                name: Schema.optionalKey(Schema.String),
                email: Schema.optionalKey(Schema.String),
              }),
            ),
          ),
          created_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          updated_at: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
          started_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          completed_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          artifacts_expired_at: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ),
            ),
          ),
          stalled: Schema.optionalKey(Schema.Boolean),
          downloadable: Schema.Boolean,
          can_rerun: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdActionsContactMerge: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          base_contact_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the contact that will remain after the merge and receive all data',
            jsonSchemaExamples: [1],
          }),
          mergee_contact_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'ID of the contact that will be merged into the base contact and deleted',
            jsonSchemaExamples: [2],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ContactBaseSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdAutomationRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AutomationRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdAutomationRules: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Rule name',
              jsonSchemaExamples: ['Add label on message create event'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description about the automation and actions',
              jsonSchemaExamples: [
                'Add label support and sales on message create event if incoming message content contains text help',
              ],
            }),
          ),
          event_name: Schema.optionalKey(
            Schema.Literals([
              'conversation_created',
              'conversation_updated',
              'conversation_resolved',
              'message_created',
            ]).annotate({
              description: 'The event when you want to execute the automation actions',
              jsonSchemaExamples: ['message_created'],
            }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable/disable automation rule' }),
          ),
          actions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({}).annotate({
                jsonSchemaExamples: [{ action_name: 'add_label', action_params: ['support'] }],
              }),
            ).annotate({
              description:
                'Array of actions which you want to perform when condition matches, e.g add label support if message contains content help.',
            }),
          ),
          conditions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({}).annotate({
                jsonSchemaExamples: [
                  {
                    attribute_key: 'content',
                    filter_operator: 'contains',
                    query_operator: 'OR',
                    values: ['help'],
                  },
                ],
              }),
            ).annotate({
              description:
                'Array of conditions on which conversation filter would work, e.g message content contains text help.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AutomationRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdAutomationRulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AutomationRuleSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdAutomationRulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdAutomationRulesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Rule name',
              jsonSchemaExamples: ['Add label on message create event'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description about the automation and actions',
              jsonSchemaExamples: [
                'Add label support and sales on message create event if incoming message content contains text help',
              ],
            }),
          ),
          event_name: Schema.optionalKey(
            Schema.Literals([
              'conversation_created',
              'conversation_updated',
              'conversation_resolved',
              'message_created',
            ]).annotate({
              description: 'The event when you want to execute the automation actions',
              jsonSchemaExamples: ['message_created'],
            }),
          ),
          active: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Enable/disable automation rule' }),
          ),
          actions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({}).annotate({
                jsonSchemaExamples: [{ action_name: 'add_label', action_params: ['support'] }],
              }),
            ).annotate({
              description:
                'Array of actions which you want to perform when condition matches, e.g add label support if message contains content help.',
            }),
          ),
          conditions: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({}).annotate({
                jsonSchemaExamples: [
                  {
                    attribute_key: 'content',
                    filter_operator: 'contains',
                    query_operator: 'OR',
                    values: ['help'],
                  },
                ],
              }),
            ).annotate({
              description:
                'Array of conditions on which conversation filter would work, e.g message content contains text help.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AutomationRuleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdPortals: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(PortalSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdPortals: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          color: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Header color for help-center in hex format',
              jsonSchemaExamples: ['#FFFFFF'],
            }),
          ),
          custom_domain: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom domain to display help center.',
              jsonSchemaExamples: ['chatwoot.help'],
            }),
          ),
          header_text: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Help center header',
              jsonSchemaExamples: ['Handbook'],
            }),
          ),
          homepage_link: Schema.optionalKey(
            Schema.String.annotate({
              description: 'link to main dashboard',
              jsonSchemaExamples: ['https://www.chatwoot.com/'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name for the portal',
              jsonSchemaExamples: ['Handbook'],
            }),
          ),
          page_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Page title for the portal',
              jsonSchemaExamples: ['Handbook'],
            }),
          ),
          slug: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Slug for the portal to display in link',
              jsonSchemaExamples: ['handbook'],
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Status to check if portal is live',
              jsonSchemaExamples: [false],
            }),
          ),
          config: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Configuration about supporting locales',
              jsonSchemaExamples: [{ allowed_locales: ['en', 'es'], default_locale: 'en' }],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortalSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdPortalsPortalSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          portal_slug: Schema.String,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortalItemSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdPortalsPortalSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          portal_slug: Schema.String,
          color: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Header color for help-center in hex format',
              jsonSchemaExamples: ['#FFFFFF'],
            }),
          ),
          custom_domain: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Custom domain to display help center.',
              jsonSchemaExamples: ['chatwoot.help'],
            }),
          ),
          header_text: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Help center header',
              jsonSchemaExamples: ['Handbook'],
            }),
          ),
          homepage_link: Schema.optionalKey(
            Schema.String.annotate({
              description: 'link to main dashboard',
              jsonSchemaExamples: ['https://www.chatwoot.com/'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Name for the portal',
              jsonSchemaExamples: ['Handbook'],
            }),
          ),
          page_title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Page title for the portal',
              jsonSchemaExamples: ['Handbook'],
            }),
          ),
          slug: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Slug for the portal to display in link',
              jsonSchemaExamples: ['handbook'],
            }),
          ),
          archived: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Status to check if portal is live',
              jsonSchemaExamples: [false],
            }),
          ),
          config: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Configuration about supporting locales',
              jsonSchemaExamples: [{ allowed_locales: ['en', 'es'], default_locale: 'en' }],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(PortalSingleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdPortalsPortalSlugCategories: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          portal_slug: Schema.String,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the category',
              jsonSchemaExamples: ['Category Name'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A description for the category',
              jsonSchemaExamples: ['Category description'],
            }),
          ),
          position: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Category position in the portal list to sort',
              jsonSchemaExamples: [1],
            }),
          ),
          slug: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The category slug used in the URL',
              jsonSchemaExamples: ['category-name'],
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The locale of the category',
              jsonSchemaExamples: ['en'],
            }),
          ),
          icon: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The icon of the category as a string (emoji)',
              jsonSchemaExamples: ['📚'],
            }),
          ),
          parent_category_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'To define parent category, e.g product documentation has multiple level features in sales category or in engineering category.',
              jsonSchemaExamples: [1],
            }),
          ),
          associated_category_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'To associate similar categories to each other, e.g same category of product documentation in different languages',
              jsonSchemaExamples: [2],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CategorySchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdPortalsPortalSlugArticles: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          portal_slug: Schema.String,
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The title of the article',
              jsonSchemaExamples: ['Article Title'],
            }),
          ),
          slug: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The slug of the article',
              jsonSchemaExamples: ['article-title'],
            }),
          ),
          position: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'article position in category',
              jsonSchemaExamples: [1],
            }),
          ),
          content: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The text content.',
              jsonSchemaExamples: ['This is the content of the article'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the article',
              jsonSchemaExamples: ['This is the description of the article'],
            }),
          ),
          category_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The category id of the article',
              jsonSchemaExamples: [1],
            }),
          ),
          author_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The author agent id of the article',
              jsonSchemaExamples: [1],
            }),
          ),
          associated_article_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'To associate similar articles to each other, e.g to provide the link for the reference.',
              jsonSchemaExamples: [2],
            }),
          ),
          status: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'The status of the article. 0 for draft, 1 for published, 2 for archived',
              jsonSchemaExamples: [1],
            }),
          ),
          locale: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The locale of the article',
              jsonSchemaExamples: ['en'],
            }),
          ),
          meta: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Use for search',
              jsonSchemaExamples: [
                {
                  tags: ['article_name'],
                  title: 'article title',
                  description: 'article description',
                },
              ],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ArticleSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdConversationsMeta: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          status: Schema.Literals(['all', 'open', 'resolved', 'pending', 'snoozed']).pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          q: Schema.optionalKey(Schema.String),
          inbox_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          team_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meta: Schema.optionalKey(
            Schema.Struct({
              mine_count: Schema.optionalKey(Schema.Number),
              unassigned_count: Schema.optionalKey(Schema.Number),
              assigned_count: Schema.optionalKey(Schema.Number),
              all_count: Schema.optionalKey(Schema.Number),
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdConversations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          assignee_type: Schema.Literals(['me', 'unassigned', 'all', 'assigned']).pipe(
            Schema.withDecodingDefault(Effect.succeed('all')),
          ),
          status: Schema.Literals(['all', 'open', 'resolved', 'pending', 'snoozed']).pipe(
            Schema.withDecodingDefault(Effect.succeed('open')),
          ),
          sort_by: Schema.Literals([
            'last_activity_at_asc',
            'last_activity_at_desc',
            'last_message_at_desc',
            'last_message_at_asc',
            'created_at_asc',
            'created_at_desc',
            'priority_asc',
            'priority_desc',
            'waiting_since_asc',
            'waiting_since_desc',
            'priority_desc_created_at_asc',
            'unread',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('last_activity_at_desc'))),
          q: Schema.optionalKey(Schema.String),
          inbox_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          team_id: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          labels: Schema.optionalKey(Schema.Array(Schema.String)),
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationListSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          source_id: Schema.String.annotate({
            description: 'Conversation source id',
            jsonSchemaExamples: ['1234567890'],
          }),
          inbox_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                'Id of inbox in which the conversation is created <br/> Allowed Inbox Types: Website, Phone, Api, Email',
              jsonSchemaExamples: [1],
            }),
          ),
          contact_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Contact Id for which conversation is created',
              jsonSchemaExamples: [1],
            }),
          ),
          additional_attributes: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'Lets you specify attributes like browser information',
              jsonSchemaExamples: [
                {
                  browser: 'Chrome',
                  browser_version: '89.0.4389.82',
                  os: 'Windows',
                  os_version: '10',
                },
              ],
            }),
          ),
          custom_attributes: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'The object to save custom attributes for conversation, accepts custom attributes key and value',
              jsonSchemaExamples: [
                { attribute_key: 'attribute_value', priority_conversation_number: 3 },
              ],
            }),
          ),
          status: Schema.optionalKey(
            Schema.Literals(['open', 'resolved', 'pending']).annotate({
              description: "Specify the conversation whether it's pending, open, closed",
              jsonSchemaExamples: ['open'],
            }),
          ),
          assignee_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Agent Id for assigning a conversation to an agent',
              jsonSchemaExamples: [1],
            }),
          ),
          team_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Team Id for assigning a conversation to a team\\',
              jsonSchemaExamples: [1],
            }),
          ),
          snoozed_until: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({
              description: 'Snoozed until date time',
              jsonSchemaExamples: ['2030-07-21T17:32:28Z'],
            }),
          ),
          message: Schema.optionalKey(
            Schema.Struct({
              content: Schema.String.annotate({
                description: 'The content of the message',
                jsonSchemaExamples: ['Hello, how can I help you?'],
              }),
              template_params: Schema.optionalKey(
                Schema.Struct({
                  name: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Name of the template',
                      jsonSchemaExamples: ['sample_issue_resolution'],
                    }),
                  ),
                  category: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Category of the template',
                      jsonSchemaExamples: ['UTILITY'],
                    }),
                  ),
                  language: Schema.optionalKey(
                    Schema.String.annotate({
                      description: 'Language of the template',
                      jsonSchemaExamples: ['en_US'],
                    }),
                  ),
                  processed_params: Schema.optionalKey(
                    Schema.Struct({}).annotate({
                      description: 'The processed param values for template variables in template',
                      jsonSchemaExamples: [{ '1': 'Chatwoot' }],
                    }),
                  ),
                }).annotate({
                  description: 'The template params for the message in case of whatsapp Channel',
                }),
              ),
            }).annotate({ description: 'The initial message to be sent to the conversation' }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Number.annotate({ description: 'ID of the conversation' })),
          account_id: Schema.optionalKey(Schema.Number.annotate({ description: 'Account Id' })),
          inbox_id: Schema.optionalKey(Schema.Number.annotate({ description: 'ID of the inbox' })),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsFilter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          page: Schema.optionalKey(Schema.Number),
          sort_by: Schema.Literals([
            'last_activity_at_asc',
            'last_activity_at_desc',
            'last_message_at_desc',
            'last_message_at_asc',
            'created_at_asc',
            'created_at_desc',
            'priority_asc',
            'priority_desc',
            'waiting_since_asc',
            'waiting_since_desc',
            'priority_desc_created_at_asc',
            'unread',
          ]).pipe(Schema.withDecodingDefault(Effect.succeed('last_activity_at_desc'))),
          payload: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                attribute_key: Schema.optionalKey(
                  Schema.String.annotate({ description: 'filter attribute name' }),
                ),
                filter_operator: Schema.optionalKey(
                  Schema.Literals([
                    'equal_to',
                    'not_equal_to',
                    'contains',
                    'does_not_contain',
                  ]).annotate({ description: 'filter operator name' }),
                ),
                values: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({
                    description: 'array of the attribute values to filter',
                  }),
                ),
                timezone: Schema.optionalKey(
                  Schema.String.annotate({
                    description:
                      'IANA timezone for created_at and last_activity_at date comparisons, including days_before. Omit to retain UTC behavior. Date-only custom attributes are not converted.',
                    jsonSchemaExamples: ['America/Sao_Paulo'],
                  }),
                ),
                query_operator: Schema.optionalKey(
                  Schema.Literals(['AND', 'OR']).annotate({ description: 'query operator name' }),
                ),
              }),
            ).annotate({
              jsonSchemaExamples: [
                [
                  {
                    attribute_key: 'browser_language',
                    filter_operator: 'not_equal_to',
                    values: ['en'],
                    query_operator: 'AND',
                  },
                  {
                    attribute_key: 'status',
                    filter_operator: 'equal_to',
                    values: ['pending'],
                    query_operator: null,
                  },
                ],
              ],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationListSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdConversationsConversationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          conversation_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationShowSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdConversationsConversationId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          conversation_id: Schema.Number.check(Schema.isInt()),
          priority: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['urgent', 'high', 'medium', 'low'])).annotate({
              description: 'The priority of the conversation. Set to null to clear the priority.',
              jsonSchemaExamples: ['high'],
            }),
          ),
          sla_policy_id: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The ID of the SLA policy (Available only in Enterprise edition)',
              jsonSchemaExamples: [1],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdToggleStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          conversation_id: Schema.Number.check(Schema.isInt()),
          status: Schema.Literals(['open', 'resolved', 'pending', 'snoozed']).annotate({
            description: 'The status of the conversation',
            jsonSchemaExamples: ['open'],
          }),
          snoozed_until: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'When status is `snoozed`, schedule the reopen time as a Unix timestamp in seconds. If not provided, the conversation is snoozed until the next customer reply. The conversation always reopens when the customer replies.',
              jsonSchemaExamples: [1757506877],
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meta: Schema.optionalKey(Schema.Struct({})),
          payload: Schema.optionalKey(
            Schema.Struct({
              success: Schema.optionalKey(Schema.Boolean),
              current_status: Schema.optionalKey(
                Schema.Literals(['open', 'resolved', 'pending', 'snoozed']),
              ),
              conversation_id: Schema.optionalKey(Schema.Number),
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdTogglePriority: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          conversation_id: Schema.Number.check(Schema.isInt()),
          priority: Schema.optionalKey(
            Schema.NullOr(Schema.Literals(['urgent', 'high', 'medium', 'low'])).annotate({
              description:
                'The priority of the conversation. Omit or set to null to clear the priority.',
              jsonSchemaExamples: ['high'],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdToggleTypingStatus: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          conversation_id: Schema.Number.check(Schema.isInt()),
          typing_status: Schema.Literals(['on', 'off']).annotate({
            description: 'Typing status to set.',
            jsonSchemaExamples: ['on'],
          }),
          is_private: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the typing event is for private notes.',
              jsonSchemaExamples: [false],
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdUpdateLastSeen: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          conversation_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationShowSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdCustomAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          conversation_id: Schema.Number.check(Schema.isInt()),
          custom_attributes: Schema.Struct({}).annotate({
            description: 'The custom attributes to be set for the conversation',
            jsonSchemaExamples: [{ order_id: '12345', previous_conversation: '67890' }],
          }),
          merge: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'When true, only the keys sent in `custom_attributes` are updated and the remaining keys are kept intact. When false (default), the whole custom attributes hash is replaced. Use the destroy_custom_attributes endpoint to remove keys.',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_attributes: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'The custom attributes of the conversation',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdDestroyCustomAttributes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          conversation_id: Schema.Number.check(Schema.isInt()),
          custom_attributes: Schema.Array(Schema.String).annotate({
            description: 'The list of custom attribute keys to remove from the conversation',
            jsonSchemaExamples: [['order_id', 'previous_conversation']],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          custom_attributes: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'The remaining custom attributes of the conversation',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdAssignments: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          conversation_id: Schema.Number.check(Schema.isInt()),
          assignee_id: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'Id of the assignee user',
              jsonSchemaExamples: [1],
            }),
          ),
          team_id: Schema.optionalKey(
            Schema.Number.annotate({
              description:
                'Id of the team. If the assignee_id is present, this param would be ignored',
              jsonSchemaExamples: [1],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdConversationsConversationIdLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          conversation_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationLabelsSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          conversation_id: Schema.Number.check(Schema.isInt()),
          labels: Schema.Array(Schema.String).annotate({
            description: 'Array of labels (comma-separated strings)',
            jsonSchemaExamples: [['support', 'billing']],
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ConversationLabelsSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdConversationsConversationIdReportingEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          conversation_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(ReportingEventSchema).annotate({
          description: 'Array of reporting events for the conversation',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdBrandedEmailLayout: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(BrandedEmailLayoutSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdBrandedEmailLayout: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          branded_email_layout: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 262144, {
                  expected: 'a string of at most 262144 characters',
                }),
              ),
            ).annotate({
              description:
                'Account-scoped Liquid HTML layout for branded email replies. Maximum length is 262,144 characters. Blank or null removes the account override.',
              jsonSchemaExamples: ['<html><body>{{ content_for_layout }}</body></html>'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(BrandedEmailLayoutSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdInboxes: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payload: Schema.optionalKey(
            Schema.Array(InboxSchema).annotate({ description: 'Array of inboxes' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdInboxes: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the inbox.',
              jsonSchemaExamples: ['Support'],
            }),
          ),
          avatar: Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'Image file for avatar.' }),
          ),
          greeting_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable greeting message.',
              jsonSchemaExamples: [true],
            }),
          ),
          greeting_message: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Greeting message to send when greeting messages are enabled.',
              jsonSchemaExamples: ['Hello, how can I help you?'],
            }),
          ),
          enable_email_collect: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable email collection.\n\nAvailable for: `Website`\n',
              jsonSchemaExamples: [true],
            }),
          ),
          csat_survey_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable CSAT survey.',
              jsonSchemaExamples: [true],
            }),
          ),
          csat_config: Schema.Struct({
            response_window_days: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(14)))
              .annotate({
                description:
                  'Number of elapsed days after the survey is sent during which responses and changes are accepted. Applies to outstanding surveys too.',
                jsonSchemaExamples: [1],
              }),
            display_type: Schema.optionalKey(
              Schema.Literals(['emoji', 'star']).annotate({
                description: 'Display style for the CSAT survey.',
                jsonSchemaExamples: ['emoji'],
              }),
            ),
            message: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Message shown with the CSAT survey.',
                jsonSchemaExamples: ['Please rate your conversation'],
              }),
            ),
            button_text: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Text shown on the CSAT survey button.',
                jsonSchemaExamples: ['Please rate us'],
              }),
            ),
            language: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Language code for the CSAT survey.',
                jsonSchemaExamples: ['en'],
              }),
            ),
            survey_rules: Schema.optionalKey(
              Schema.Struct({
                operator: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['contains'] }),
                ),
                values: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['billing']] }),
                ),
              }).annotate({ description: 'Rules that decide when to show the CSAT survey.' }),
            ),
          }).annotate({ description: 'CSAT survey configuration.' }),
          enable_auto_assignment: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable Auto Assignment.',
              jsonSchemaExamples: [true],
            }),
          ),
          working_hours_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable working hours.',
              jsonSchemaExamples: [true],
            }),
          ),
          out_of_office_message: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Out of office message to send outside working hours.',
              jsonSchemaExamples: [
                'We are currently out of office. Please leave a message and we will get back to you.',
              ],
            }),
          ),
          timezone: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Timezone of the inbox.',
              jsonSchemaExamples: ['America/New_York'],
            }),
          ),
          allow_messages_after_resolved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Allow messages after conversation is resolved.\n\nAvailable for: `Website`\n',
              jsonSchemaExamples: [true],
            }),
          ),
          lock_to_single_conversation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Lock contact messages to a single active conversation.\n\nAvailable for: `API` `LINE` `Telegram` `WhatsApp` `SMS`\n',
              jsonSchemaExamples: [true],
            }),
          ),
          portal_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Id of the help center portal to attach to the inbox.',
              jsonSchemaExamples: [1],
            }),
          ),
          sender_name_type: Schema.optionalKey(
            Schema.Literals(['friendly', 'professional']).annotate({
              description:
                'Sender name type for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
              jsonSchemaExamples: ['friendly'],
            }),
          ),
          business_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Business name for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
              jsonSchemaExamples: ['My Business'],
            }),
          ),
          channel: Schema.optionalKey(
            Schema.Union([
              (() => {
                const M0 = InboxCreateWebWidgetChannelPayloadSchema
                const M1 = Schema.Struct({ type: Schema.Literal('web_widget') })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
              (() => {
                const M0 = InboxCreateApiChannelPayloadSchema
                const M1 = Schema.Struct({ type: Schema.Literal('api') })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
              (() => {
                const M0 = InboxCreateEmailChannelPayloadSchema
                const M1 = Schema.Struct({ type: Schema.Literal('email') })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
              (() => {
                const M0 = InboxCreateLineChannelPayloadSchema
                const M1 = Schema.Struct({ type: Schema.Literal('line') })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
              (() => {
                const M0 = InboxCreateTelegramChannelPayloadSchema
                const M1 = Schema.Struct({ type: Schema.Literal('telegram') })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
              (() => {
                const M0 = InboxCreateWhatsappChannelPayloadSchema
                const M1 = Schema.Struct({ type: Schema.Literal('whatsapp') })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
              (() => {
                const M0 = InboxCreateSmsChannelPayloadSchema
                const M1 = Schema.Struct({ type: Schema.Literal('sms') })
                const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
                  Schema.is(M0)(input) && Schema.is(M1)(input)
                return Schema.Unknown.pipe(
                  Schema.decodeTo(Schema.declare(isAll), {
                    decode: SchemaGetter.transformEffect((input) =>
                      Effect.all([
                        Schema.decodeUnknownEffect(M0)(input),
                        Schema.decodeUnknownEffect(M1)(input),
                      ]).pipe(
                        Effect.mapError((error) => error.issue),
                        Effect.flatMap((values) => {
                          const merged = values.every(
                            (value) =>
                              typeof value === 'object' && value !== null && !Array.isArray(value),
                          )
                            ? Object.assign({}, ...values)
                            : values[0]
                          return isAll(merged)
                            ? Effect.succeed(merged)
                            : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                        }),
                      ),
                    ),
                    encode: SchemaGetter.passthrough({ strict: false }),
                  }),
                )
              })(),
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InboxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdInboxesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()), id: Schema.Number }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InboxSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdInboxesId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          id: Schema.Number,
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the inbox.',
              jsonSchemaExamples: ['Support'],
            }),
          ),
          avatar: Schema.optionalKey(
            Schema.instanceOf(File).annotate({ description: 'Image file for avatar.' }),
          ),
          greeting_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable greeting message.',
              jsonSchemaExamples: [true],
            }),
          ),
          greeting_message: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Greeting message to send when greeting messages are enabled.',
              jsonSchemaExamples: ['Hello, how can I help you?'],
            }),
          ),
          enable_email_collect: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable email collection.\n\nAvailable for: `Website`\n',
              jsonSchemaExamples: [true],
            }),
          ),
          csat_survey_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable CSAT survey.',
              jsonSchemaExamples: [true],
            }),
          ),
          csat_config: Schema.Struct({
            response_window_days: Schema.Number.check(
              Schema.isInt(),
              Schema.isGreaterThanOrEqualTo(1),
            )
              .pipe(Schema.withDecodingDefault(Effect.succeed(14)))
              .annotate({
                description:
                  'Number of elapsed days after the survey is sent during which responses and changes are accepted. Applies to outstanding surveys too.',
                jsonSchemaExamples: [1],
              }),
            display_type: Schema.optionalKey(
              Schema.Literals(['emoji', 'star']).annotate({
                description: 'Display style for the CSAT survey.',
                jsonSchemaExamples: ['emoji'],
              }),
            ),
            message: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Message shown with the CSAT survey.',
                jsonSchemaExamples: ['Please rate your conversation'],
              }),
            ),
            button_text: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Text shown on the CSAT survey button.',
                jsonSchemaExamples: ['Please rate us'],
              }),
            ),
            language: Schema.optionalKey(
              Schema.String.annotate({
                description: 'Language code for the CSAT survey.',
                jsonSchemaExamples: ['en'],
              }),
            ),
            survey_rules: Schema.optionalKey(
              Schema.Struct({
                operator: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['contains'] }),
                ),
                values: Schema.optionalKey(
                  Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [['billing']] }),
                ),
              }).annotate({ description: 'Rules that decide when to show the CSAT survey.' }),
            ),
          }).annotate({ description: 'CSAT survey configuration.' }),
          enable_auto_assignment: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable Auto Assignment.',
              jsonSchemaExamples: [true],
            }),
          ),
          working_hours_enabled: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Enable working hours.',
              jsonSchemaExamples: [true],
            }),
          ),
          out_of_office_message: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Out of office message to send outside working hours.',
              jsonSchemaExamples: [
                'We are currently out of office. Please leave a message and we will get back to you.',
              ],
            }),
          ),
          timezone: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Timezone of the inbox.',
              jsonSchemaExamples: ['America/New_York'],
            }),
          ),
          allow_messages_after_resolved: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Allow messages after conversation is resolved.\n\nAvailable for: `Website`\n',
              jsonSchemaExamples: [true],
            }),
          ),
          lock_to_single_conversation: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'Lock contact messages to a single active conversation.\n\nAvailable for: `API` `LINE` `Telegram` `WhatsApp` `SMS`\n',
              jsonSchemaExamples: [true],
            }),
          ),
          portal_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Id of the help center portal to attach to the inbox.',
              jsonSchemaExamples: [1],
            }),
          ),
          sender_name_type: Schema.optionalKey(
            Schema.Literals(['friendly', 'professional']).annotate({
              description:
                'Sender name type for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
              jsonSchemaExamples: ['friendly'],
            }),
          ),
          business_name: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Business name for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
              jsonSchemaExamples: ['My Business'],
            }),
          ),
          branded_email_layout: Schema.optionalKey(
            Schema.NullOr(
              Schema.String.check(
                Schema.makeFilter((input) => [...input].length <= 262144, {
                  expected: 'a string of at most 262144 characters',
                }),
              ),
            ).annotate({
              description:
                'Liquid HTML layout for outbound email replies. Must include `{{ content_for_layout }}` and be 262,144 characters or shorter.\n\nAvailable for: `Email`\n',
              jsonSchemaExamples: ['<html><body>{{ content_for_layout }}</body></html>'],
            }),
          ),
          channel: Schema.optionalKey(
            Schema.Union([
              InboxUpdateWebWidgetChannelPayloadSchema,
              InboxUpdateApiChannelPayloadSchema,
              InboxUpdateEmailChannelPayloadSchema,
              InboxUpdateLineChannelPayloadSchema,
              InboxUpdateTelegramChannelPayloadSchema,
              InboxUpdateWhatsappChannelPayloadSchema,
              InboxUpdateSmsChannelPayloadSchema,
            ]),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InboxSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdInboxesIdMessageTemplates: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          id: Schema.Number,
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payload: Schema.optionalKey(
            Schema.Array(Schema.Unknown).annotate({
              description: 'Native or Twilio WhatsApp message templates available for the inbox',
            }),
          ),
          meta: Schema.optionalKey(
            Schema.Struct({
              last_sync_attempt_at: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ).annotate({
                  description: 'Time when template synchronization was last attempted',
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
  getApiV1AccountsAccountIdInboxesIdAgentBot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()), id: Schema.Number }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentBotSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdInboxesIdSetAgentBot: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          id: Schema.Number,
          agent_bot: Schema.Number.annotate({
            description: 'Agent bot ID',
            jsonSchemaExamples: [1],
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdInboxMembersInboxId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          inbox_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payload: Schema.optionalKey(
            Schema.Array(AgentSchema).annotate({ description: 'Array of all active agents' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdInboxMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          inbox_id: Schema.Number.check(Schema.isInt()).annotate({
            description: 'The ID of the inbox',
            jsonSchemaExamples: [1],
          }),
          user_ids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'IDs of users to be added to the inbox',
            jsonSchemaExamples: [[1]],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payload: Schema.optionalKey(
            Schema.Array(AgentSchema).annotate({ description: 'Array of all active agents' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdInboxMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          inbox_id: Schema.String.annotate({ description: 'The ID of the inbox' }),
          user_ids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'IDs of users to be deleted from the inbox',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdInboxMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          inbox_id: Schema.String.annotate({
            description: 'The ID of the inbox',
            jsonSchemaExamples: [1],
          }),
          user_ids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'IDs of users to be added to the inbox',
            jsonSchemaExamples: [[1]],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payload: Schema.optionalKey(
            Schema.Array(AgentSchema).annotate({ description: 'Array of all active agents' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payload: Schema.optionalKey(
            Schema.Array(LabelSchema).annotate({ description: 'Array of labels' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdLabels: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The label title',
              jsonSchemaExamples: ['support'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short description for the label',
              jsonSchemaExamples: ['Conversations that need support follow-up'],
            }),
          ),
          color: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Hex color code for the label',
              jsonSchemaExamples: ['#1f93ff'],
            }),
          ),
          show_on_sidebar: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the label should appear in the sidebar',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdLabelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()), id: Schema.Number }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdLabelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()), id: Schema.Number }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdLabelsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          id: Schema.Number,
          title: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The label title',
              jsonSchemaExamples: ['support'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'A short description for the label',
              jsonSchemaExamples: ['Conversations that need support follow-up'],
            }),
          ),
          color: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Hex color code for the label',
              jsonSchemaExamples: ['#1f93ff'],
            }),
          ),
          show_on_sidebar: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Whether the label should appear in the sidebar',
              jsonSchemaExamples: [true],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(LabelSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdConversationsConversationIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          conversation_id: Schema.Number.check(Schema.isInt()),
          after: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          before: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          meta: Schema.optionalKey(
            Schema.Struct({
              labels: Schema.optionalKey(Schema.Array(Schema.String)),
              additional_attributes: Schema.optionalKey(Schema.Struct({})),
              contact: Schema.optionalKey(ContactSchema),
              assignee: Schema.optionalKey(AgentSchema),
              agent_last_seen_at: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
              ),
              assignee_last_seen_at: Schema.optionalKey(
                Schema.NullOr(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
              ),
            }),
          ),
          payload: Schema.optionalKey(
            Schema.Array(MessageSchema).annotate({ description: 'Array of messages' }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          conversation_id: Schema.Number.check(Schema.isInt()),
          content: Schema.String.annotate({
            description: 'The content of the message',
            jsonSchemaExamples: ['Hello, how can I help you?'],
          }),
          message_type: Schema.optionalKey(
            Schema.Literals(['outgoing', 'incoming']).annotate({
              description: 'The type of the message',
              jsonSchemaExamples: ['outgoing'],
            }),
          ),
          private: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'Flag to identify if it is a private note',
              jsonSchemaExamples: [false],
            }),
          ),
          content_type: Schema.optionalKey(
            Schema.Literals([
              'text',
              'input_email',
              'cards',
              'input_select',
              'form',
              'article',
            ]).annotate({
              description: 'Content type of the message',
              jsonSchemaExamples: ['text'],
            }),
          ),
          content_attributes: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description:
                'Attributes based on the content type. For `input_select`, provide an `items` array with\n`title`, `value`, and optional `description`. WhatsApp list messages use `description`\nas the row subtitle when present.\n\nFor replies, set `in_reply_to` to a Chatwoot message ID in this conversation,\nor `in_reply_to_external_id` to its `source_id`.\n',
              jsonSchemaExamples: [
                {
                  items: [
                    {
                      title: 'Option 1',
                      value: 'option_1',
                      description: 'Optional WhatsApp list row subtitle',
                    },
                  ],
                },
              ],
            }),
          ),
          source_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'External message ID, returned as `source_id`. Use it with\n`content_attributes.in_reply_to_external_id` to reference this message in a reply.\n',
              jsonSchemaExamples: ['external-message-123'],
            }),
          ),
          sender_type: Schema.optionalKey(
            Schema.Literal('AgentBot').annotate({
              description:
                'Use `AgentBot` with `sender_id` to send an outgoing message as that bot.\n',
              jsonSchemaExamples: ['AgentBot'],
            }),
          ),
          sender_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Agent bot ID when `sender_type` is `AgentBot`.',
              jsonSchemaExamples: [1],
            }),
          ),
          echo_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Client-generated ID returned in the response and real-time event to match an optimistic message.\n',
              jsonSchemaExamples: ['client-message-123'],
            }),
          ),
          campaign_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The campaign id to which the message belongs',
              jsonSchemaExamples: [1],
            }),
          ),
          template_params: Schema.Struct({
            name: Schema.String.annotate({
              description:
                'Name of the WhatsApp template (must be approved in WhatsApp Business Manager)',
              jsonSchemaExamples: ['purchase_receipt'],
            }),
            category: Schema.Literals([
              'UTILITY',
              'MARKETING',
              'SHIPPING_UPDATE',
              'TICKET_UPDATE',
              'ISSUE_RESOLUTION',
            ]).annotate({
              description: 'Category of the template',
              jsonSchemaExamples: ['UTILITY'],
            }),
            language: Schema.String.annotate({
              description: 'Language code of the template (BCP 47 format)',
              jsonSchemaExamples: ['en_US'],
            }),
            content_mode: Schema.Literals(['raw_template', 'rendered'])
              .pipe(Schema.withDecodingDefault(Effect.succeed('rendered')))
              .annotate({
                description:
                  'Format of the top-level `content` field. Existing clients may send rendered\ncontent or omit this field. Set this to `raw_template` only when `content`\ncontains the original template body placeholders.\n',
              }),
            processed_params: Schema.Struct({
              body: Schema.optionalKey(
                Schema.Record(Schema.String, Schema.String).annotate({
                  description: 'Body component parameters with variable placeholders',
                  jsonSchemaExamples: [{ '1': 'Visa', '2': 'Nike', '3': 'Bill' }],
                }),
              ),
              header: Schema.optionalKey(
                Schema.Struct({
                  media_url: Schema.optionalKey(
                    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate(
                      {
                        description:
                          'Publicly accessible URL for IMAGE, VIDEO, or DOCUMENT headers',
                        jsonSchemaExamples: [
                          'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
                        ],
                      },
                    ),
                  ),
                  media_type: Schema.optionalKey(
                    Schema.Literals(['image', 'video', 'document']).annotate({
                      description: 'Type of media for the header',
                      jsonSchemaExamples: ['document'],
                    }),
                  ),
                }).annotate({ description: 'Header component parameters for media templates' }),
              ),
              buttons: Schema.optionalKey(
                Schema.Array(
                  Schema.Struct({
                    type: Schema.optionalKey(
                      Schema.Literals(['url', 'copy_code']).annotate({
                        description: 'Type of button parameter',
                      }),
                    ),
                    parameter: Schema.optionalKey(
                      Schema.String.annotate({
                        description: 'Dynamic parameter value for the button',
                        jsonSchemaExamples: ['SSFSDFSD'],
                      }),
                    ),
                  }),
                ).annotate({
                  description: 'Button component parameters for interactive templates',
                }),
              ),
            }).annotate({
              description: 'Processed template parameters organized by component type',
            }),
          }).annotate({
            description: 'WhatsApp template parameters for sending structured messages',
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = GenericIdSchema
          const M1 = MessageSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdConversationsConversationIdMessagesMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          conversation_id: Schema.Number.check(Schema.isInt()),
          message_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdConversationsConversationIdMessagesMessageId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          conversation_id: Schema.Number.check(Schema.isInt()),
          message_id: Schema.Number.check(Schema.isInt()),
          status: Schema.Literals(['sent', 'delivered', 'read', 'failed']).annotate({
            description: 'The new status of the message',
          }),
          external_error: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Error description, stored only when status is failed',
            }),
          ),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        (() => {
          const M0 = GenericIdSchema
          const M1 = MessageSchema
          const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
            Schema.is(M0)(input) && Schema.is(M1)(input)
          return Schema.Unknown.pipe(
            Schema.decodeTo(Schema.declare(isAll), {
              decode: SchemaGetter.transformEffect((input) =>
                Effect.all([
                  Schema.decodeUnknownEffect(M0)(input),
                  Schema.decodeUnknownEffect(M1)(input),
                ]).pipe(
                  Effect.mapError((error) => error.issue),
                  Effect.flatMap((values) => {
                    const merged = values.every(
                      (value) =>
                        typeof value === 'object' && value !== null && !Array.isArray(value),
                    )
                      ? Object.assign({}, ...values)
                      : values[0]
                    return isAll(merged)
                      ? Effect.succeed(merged)
                      : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                  }),
                ),
              ),
              encode: SchemaGetter.passthrough({ strict: false }),
            }),
          )
        })(),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdIntegrationsApps: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payload: Schema.optionalKey(
            Schema.Array(IntegrationsAppSchema).annotate({
              description: 'Array of Integration apps',
            }),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdIntegrationsHooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          app_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The ID of app for which integration hook is being created',
              jsonSchemaExamples: [1],
            }),
          ),
          inbox_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The inbox ID, if the hook is an inbox hook',
              jsonSchemaExamples: [1],
            }),
          ),
          status: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The status of the integration (0 for inactive, 1 for active)',
              jsonSchemaExamples: [1],
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'The settings required by the integration',
              jsonSchemaExamples: [{}],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationsHookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdIntegrationsHooksHookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          hook_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdIntegrationsHooksHookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          hook_id: Schema.Number.check(Schema.isInt()),
          status: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The status of the integration (0 for inactive, 1 for active)',
              jsonSchemaExamples: [1],
            }),
          ),
          settings: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'The settings required by the integration',
              jsonSchemaExamples: [{}],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(IntegrationsHookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Profile: t.procedure.output(Schema.toStandardSchemaV1(UserSchema)).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1Profile: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          profile: Schema.Struct({
            name: Schema.optionalKey(Schema.String),
            email: Schema.optionalKey(Schema.String),
            display_name: Schema.optionalKey(Schema.String),
            message_signature: Schema.optionalKey(Schema.String),
            phone_number: Schema.optionalKey(Schema.String),
            current_password: Schema.optionalKey(Schema.String),
            password: Schema.optionalKey(Schema.String),
            password_confirmation: Schema.optionalKey(Schema.String),
            ui_settings: Schema.optionalKey(Schema.Struct({})),
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(UserSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdTeams: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(TeamSchema).annotate({ description: 'Array of teams' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdTeams: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the team',
              jsonSchemaExamples: ['Support Team'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the team',
              jsonSchemaExamples: ['This is a team of support agents'],
            }),
          ),
          allow_auto_assign: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If this setting is turned on, the system would automatically assign the conversation to an agent in the team while assigning the conversation to a team',
              jsonSchemaExamples: [true],
            }),
          ),
          icon: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An emoji or icon shown next to the team',
              jsonSchemaExamples: ['🚀'],
            }),
          ),
          icon_color: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The color used for the team icon',
              jsonSchemaExamples: ['#6C5CE7'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdTeamsTeamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          team_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdTeamsTeamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          team_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdTeamsTeamId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          team_id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the team',
              jsonSchemaExamples: ['Support Team'],
            }),
          ),
          description: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The description of the team',
              jsonSchemaExamples: ['This is a team of support agents'],
            }),
          ),
          allow_auto_assign: Schema.optionalKey(
            Schema.Boolean.annotate({
              description:
                'If this setting is turned on, the system would automatically assign the conversation to an agent in the team while assigning the conversation to a team',
              jsonSchemaExamples: [true],
            }),
          ),
          icon: Schema.optionalKey(
            Schema.String.annotate({
              description: 'An emoji or icon shown next to the team',
              jsonSchemaExamples: ['🚀'],
            }),
          ),
          icon_color: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The color used for the team icon',
              jsonSchemaExamples: ['#6C5CE7'],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdTeamsTeamIdTeamMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          team_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(AgentSchema).annotate({ description: 'Array of all agents in the team' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdTeamsTeamIdTeamMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          team_id: Schema.Number.check(Schema.isInt()),
          user_ids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'IDs of users to be added to the team',
            jsonSchemaExamples: [[1]],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(AgentSchema).annotate({ description: 'Array of all active agents' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdTeamsTeamIdTeamMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          team_id: Schema.Number.check(Schema.isInt()),
          user_ids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'IDs of users to be deleted from the team',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdTeamsTeamIdTeamMembers: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          team_id: Schema.Number.check(Schema.isInt()),
          user_ids: Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
            description: 'IDs of users to be added to the team',
            jsonSchemaExamples: [[1]],
          }),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(AgentSchema).annotate({ description: 'Array of all agents in the team' }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCustomFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          filter_type: Schema.optionalKey(Schema.Literals(['conversation', 'contact', 'report'])),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(CustomFilterSchema).annotate({ description: 'Array of custom filters' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdCustomFilters: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          filter_type: Schema.optionalKey(Schema.Literals(['conversation', 'contact', 'report'])),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the custom filter',
              jsonSchemaExamples: ['My Custom Filter'],
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['conversation', 'contact', 'report']).annotate({
              description: 'The description about the custom filter',
              jsonSchemaExamples: ['conversation'],
            }),
          ),
          query: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'A query that needs to be saved as a custom filter',
              jsonSchemaExamples: [{}],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomFilterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCustomFiltersCustomFilterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          custom_filter_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomFilterSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdCustomFiltersCustomFilterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          custom_filter_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdCustomFiltersCustomFilterId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          custom_filter_id: Schema.Number.check(Schema.isInt()),
          name: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The name of the custom filter',
              jsonSchemaExamples: ['My Custom Filter'],
            }),
          ),
          type: Schema.optionalKey(
            Schema.Literals(['conversation', 'contact', 'report']).annotate({
              description: 'The description about the custom filter',
              jsonSchemaExamples: ['conversation'],
            }),
          ),
          query: Schema.optionalKey(
            Schema.Struct({}).annotate({
              description: 'A query that needs to be saved as a custom filter',
              jsonSchemaExamples: [{}],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CustomFilterSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(WebhookSchema).annotate({ description: 'Array of webhook objects' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdWebhooks: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The url where the events should be sent',
              jsonSchemaExamples: ['https://example.com/webhook'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the webhook' }),
          ),
          subscriptions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'conversation_created',
                'conversation_status_changed',
                'conversation_updated',
                'message_created',
                'message_updated',
                'contact_created',
                'contact_updated',
                'webwidget_triggered',
                'conversation_typing_on',
                'conversation_typing_off',
                'article_created',
                'article_updated',
                'article_deleted',
              ]),
            ).annotate({
              description: 'The events you want to subscribe to.',
              jsonSchemaExamples: [['conversation_created', 'conversation_status_changed']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          webhook_id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdWebhooksWebhookId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          webhook_id: Schema.Number.check(Schema.isInt()),
          url: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The url where the events should be sent',
              jsonSchemaExamples: ['https://example.com/webhook'],
            }),
          ),
          name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The name of the webhook' }),
          ),
          subscriptions: Schema.optionalKey(
            Schema.Array(
              Schema.Literals([
                'conversation_created',
                'conversation_status_changed',
                'conversation_updated',
                'message_created',
                'message_updated',
                'contact_created',
                'contact_updated',
                'webwidget_triggered',
                'conversation_typing_on',
                'conversation_typing_off',
                'article_created',
                'article_updated',
                'article_deleted',
              ]),
            ).annotate({
              description: 'The events you want to subscribe to.',
              jsonSchemaExamples: [['conversation_created', 'conversation_status_changed']],
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(WebhookSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdReportingEvents: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          since: Schema.optionalKey(Schema.String),
          until: Schema.optionalKey(Schema.String),
          inbox_id: Schema.optionalKey(Schema.Number),
          user_id: Schema.optionalKey(Schema.Number),
          name: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ReportingEventsListResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReports: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          metric: Schema.Literals([
            'conversations_count',
            'incoming_messages_count',
            'outgoing_messages_count',
            'avg_first_response_time',
            'avg_resolution_time',
            'resolutions_count',
          ]),
          type: Schema.Literals(['account', 'agent', 'inbox', 'label', 'team']),
          id: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(Schema.String),
          until: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(
          Schema.Struct({
            value: Schema.optionalKey(Schema.String),
            timestamp: Schema.optionalKey(Schema.Number),
          }),
        ).annotate({ description: 'Array of date based conversation statistics' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReportsSummary: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          type: Schema.Literals(['account', 'agent', 'inbox', 'label', 'team']),
          id: Schema.optionalKey(Schema.String),
          since: Schema.optionalKey(Schema.String),
          until: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AccountSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReportsConversations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          type: Schema.Literal('account'),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          open: Schema.optionalKey(Schema.Number),
          unattended: Schema.optionalKey(Schema.Number),
          unassigned: Schema.optionalKey(Schema.Number),
        }).annotate({ description: 'Object of account conversation metrics' }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReportsConversations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          type: Schema.Literal('agent'),
          user_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Array(AgentConversationMetricsSchema).annotate({
          description: 'Array of agent based conversation metrics',
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdSummaryReportsChannel: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          since: Schema.optionalKey(Schema.String),
          until: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(ChannelSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdSummaryReportsInbox: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          since: Schema.optionalKey(Schema.String),
          until: Schema.optionalKey(Schema.String),
          business_hours: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InboxSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdSummaryReportsAgent: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          since: Schema.optionalKey(Schema.String),
          until: Schema.optionalKey(Schema.String),
          business_hours: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(AgentSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdSummaryReportsTeam: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          since: Schema.optionalKey(Schema.String),
          until: Schema.optionalKey(Schema.String),
          business_hours: Schema.optionalKey(Schema.Boolean),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(TeamSummarySchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReportsFirstResponseTimeDistribution: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          since: Schema.optionalKey(Schema.String),
          until: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(FirstResponseTimeDistributionSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReportsInboxLabelMatrix: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          since: Schema.optionalKey(Schema.String),
          until: Schema.optionalKey(Schema.String),
          inbox_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
          label_ids: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(InboxLabelMatrixSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReportsOutgoingMessagesCount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          since: Schema.optionalKey(Schema.String),
          until: Schema.optionalKey(Schema.String),
          group_by: Schema.Literals(['agent', 'team', 'inbox', 'label']),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(OutgoingMessagesCountSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCampaigns: t.procedure
    .input(
      Schema.toStandardSchemaV1(Schema.Struct({ account_id: Schema.Number.check(Schema.isInt()) })),
    )
    .output(Schema.toStandardSchemaV1(Schema.Array(CampaignSchema)))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdCampaigns: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          campaign: (() => {
            const M0 = CampaignFieldsSchema
            const M1 = Schema.StructWithRest(Schema.Struct({}), [
              Schema.Record(Schema.String, Schema.Unknown),
            ]).check(
              Schema.makeFilter((input) =>
                ['title', 'inbox_id', 'message'].every((key) => key in input),
              ),
            )
            const M2 = Schema.Union([
              Schema.Struct({
                trigger_rules: Schema.Struct({
                  url: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
                }),
              }).annotate({
                description:
                  'For a Website inbox, supply URL trigger rules. An audience is not required.',
              }),
              Schema.StructWithRest(Schema.Struct({}), [
                Schema.Record(Schema.String, Schema.Unknown),
              ])
                .check(Schema.makeFilter((input) => ['audience'].every((key) => key in input)))
                .annotate({
                  description:
                    'For an SMS or Twilio SMS inbox, supply at least one audience label.',
                }),
              Schema.StructWithRest(Schema.Struct({}), [
                Schema.Record(Schema.String, Schema.Unknown),
              ])
                .check(
                  Schema.makeFilter((input) =>
                    ['audience', 'template_params'].every((key) => key in input),
                  ),
                )
                .annotate({
                  description:
                    'For a WhatsApp Cloud inbox with campaigns enabled, supply audience labels and template parameters.',
                }),
            ])
            const isAll = (
              input: unknown,
            ): input is typeof M0.Type & typeof M1.Type & typeof M2.Type =>
              Schema.is(M0)(input) && Schema.is(M1)(input) && Schema.is(M2)(input)
            return Schema.Unknown.pipe(
              Schema.decodeTo(Schema.declare(isAll), {
                decode: SchemaGetter.transformEffect((input) =>
                  Effect.all([
                    Schema.decodeUnknownEffect(M0)(input),
                    Schema.decodeUnknownEffect(M1)(input),
                    Schema.decodeUnknownEffect(M2)(input),
                  ]).pipe(
                    Effect.mapError((error) => error.issue),
                    Effect.flatMap((values) => {
                      const merged = values.every(
                        (value) =>
                          typeof value === 'object' && value !== null && !Array.isArray(value),
                      )
                        ? Object.assign({}, ...values)
                        : values[0]
                      return isAll(merged)
                        ? Effect.succeed(merged)
                        : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                    }),
                  ),
                ),
                encode: SchemaGetter.passthrough({ strict: false }),
              }),
            )
          })().annotate({
            description:
              'Choose the variant matching the inbox referenced by inbox_id. The channel type is stored on the inbox and cannot be inferred from this request by a schema validator. These variants describe the inputs needed for delivery; creation can accept incomplete inputs without guaranteeing that the campaign will send.',
          }),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CampaignSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCampaignsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CampaignSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdCampaignsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdCampaignsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_id: Schema.Number.check(Schema.isInt()),
          id: Schema.Number.check(Schema.isInt()),
          campaign: CampaignFieldsSchema,
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(CampaignSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
