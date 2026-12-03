import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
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
    .input(z.object({ account_id: z.int() }))
    .output(AccountShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountId: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        name: z
          .string()
          .meta({ description: 'Name of the account', examples: ['My Account'] })
          .exactOptional(),
        locale: z
          .string()
          .meta({ description: 'The locale of the account', examples: ['en'] })
          .exactOptional(),
        domain: z
          .string()
          .meta({ description: 'The domain of the account', examples: ['example.com'] })
          .exactOptional(),
        support_email: z
          .string()
          .meta({
            description: 'The support email of the account',
            examples: ['support@example.com'],
          })
          .exactOptional(),
        auto_resolve_after: z
          .int()
          .min(10)
          .max(1439856)
          .nullable()
          .meta({
            description: 'Auto resolve conversations after specified minutes',
            examples: [1440],
          })
          .exactOptional(),
        auto_resolve_message: z
          .string()
          .nullable()
          .meta({
            description: 'Message to send when auto resolving',
            examples: ['This conversation has been automatically resolved due to inactivity'],
          })
          .exactOptional(),
        auto_resolve_ignore_waiting: z
          .boolean()
          .nullable()
          .meta({
            description: 'Whether to ignore waiting conversations for auto resolve',
            examples: [false],
          })
          .exactOptional(),
        industry: z
          .string()
          .meta({ description: 'Industry type', examples: ['Technology'] })
          .exactOptional(),
        company_size: z
          .string()
          .meta({ description: 'Company size', examples: ['50-100'] })
          .exactOptional(),
        timezone: z
          .string()
          .meta({ description: 'Account timezone', examples: ['UTC'] })
          .exactOptional(),
      }),
    )
    .output(AccountDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdAuditLogs: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        page: z.int().default(1).exactOptional(),
        q: z.string().exactOptional(),
        types: z.array(z.string().meta({ examples: ['Inbox'] })).exactOptional(),
        since: z
          .int()
          .meta({ examples: [1755388800] })
          .exactOptional(),
        until: z
          .int()
          .meta({ examples: [1755993599] })
          .exactOptional(),
        sort: z.enum(['desc', 'asc']).default('desc').exactOptional(),
      }),
    )
    .output(
      z.object({
        per_page: z
          .int()
          .meta({ description: 'Number of items per page', examples: [25] })
          .exactOptional(),
        total_entries: z
          .int()
          .meta({ description: 'Total number of audit log entries', examples: [150] })
          .exactOptional(),
        current_page: z
          .int()
          .meta({ description: 'Current page number', examples: [1] })
          .exactOptional(),
        audit_logs: z
          .array(AuditLogSchema)
          .meta({ description: 'Array of audit log entries' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdAgentBots: t.procedure
    .input(z.object({ account_id: z.int() }))
    .output(z.array(AgentBotSchema).meta({ description: 'Array of agent bots' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdAgentBots: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        name: z
          .string()
          .meta({ description: 'The name of the agent bot', examples: ['My Agent Bot'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The description of the agent bot',
            examples: ['This is a sample agent bot'],
          })
          .exactOptional(),
        outgoing_url: z
          .string()
          .meta({
            description: 'The webhook URL for the bot',
            examples: ['https://example.com/webhook'],
          })
          .exactOptional(),
        avatar: z
          .file()
          .meta({
            description: 'Send the form data with the avatar image binary or use the avatar_url',
          })
          .exactOptional(),
        avatar_url: z
          .string()
          .meta({
            description: 'The url to a jpeg, png file for the agent bot avatar',
            examples: ['https://example.com/avatar.png'],
          })
          .exactOptional(),
        bot_type: z
          .int()
          .meta({ description: 'The type of the bot (0 for webhook)', examples: [0] })
          .exactOptional(),
        bot_config: z
          .object({})
          .meta({ description: 'The configuration for the bot', examples: [{}] })
          .exactOptional(),
      }),
    )
    .output(AgentBotSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdAgentBotsId: t.procedure
    .input(z.object({ account_id: z.int(), id: z.int() }))
    .output(AgentBotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdAgentBotsId: t.procedure
    .input(z.object({ account_id: z.int(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdAgentBotsId: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        id: z.int(),
        name: z
          .string()
          .meta({ description: 'The name of the agent bot', examples: ['My Agent Bot'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The description of the agent bot',
            examples: ['This is a sample agent bot'],
          })
          .exactOptional(),
        outgoing_url: z
          .string()
          .meta({
            description: 'The webhook URL for the bot',
            examples: ['https://example.com/webhook'],
          })
          .exactOptional(),
        avatar: z
          .file()
          .meta({
            description: 'Send the form data with the avatar image binary or use the avatar_url',
          })
          .exactOptional(),
        avatar_url: z
          .string()
          .meta({
            description: 'The url to a jpeg, png file for the agent bot avatar',
            examples: ['https://example.com/avatar.png'],
          })
          .exactOptional(),
        bot_type: z
          .int()
          .meta({ description: 'The type of the bot (0 for webhook)', examples: [0] })
          .exactOptional(),
        bot_config: z
          .object({})
          .meta({ description: 'The configuration for the bot', examples: [{}] })
          .exactOptional(),
      }),
    )
    .output(AgentBotSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdAgents: t.procedure
    .input(z.object({ account_id: z.int() }))
    .output(z.array(AgentSchema).meta({ description: 'Array of all active agents' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdAgents: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        name: z.string().meta({ description: 'Full Name of the agent', examples: ['John Doe'] }),
        email: z
          .string()
          .meta({ description: 'Email of the Agent', examples: ['john.doe@acme.inc'] }),
        role: z
          .enum(['agent', 'administrator'])
          .meta({ description: 'Whether its administrator or agent', examples: ['agent'] }),
        availability: z
          .enum(['online', 'busy', 'offline'])
          .meta({ description: 'The configured availability of the agent.', examples: ['online'] })
          .exactOptional(),
        auto_offline: z
          .boolean()
          .meta({
            description: 'Whether the agent is automatically marked offline when they are away.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(AgentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdAgentsId: t.procedure
    .input(z.object({ account_id: z.int(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdAgentsId: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        id: z.int(),
        role: z
          .enum(['agent', 'administrator'])
          .meta({ description: 'Whether its administrator or agent', examples: ['agent'] }),
        availability: z
          .enum(['online', 'busy', 'offline'])
          .meta({ description: 'The configured availability of the agent.', examples: ['online'] })
          .exactOptional(),
        auto_offline: z
          .boolean()
          .meta({
            description: 'Whether the agent is automatically marked offline when they are away.',
            examples: [true],
          })
          .exactOptional(),
      }),
    )
    .output(AgentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCannedResponses: t.procedure
    .input(z.object({ account_id: z.int() }))
    .output(z.array(CannedResponseSchema).meta({ description: 'Array of all canned responses' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdCannedResponses: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        content: z
          .string()
          .meta({
            description: 'Message content for canned response',
            examples: ['Hello, {{contact.name}}! Welcome to our service.'],
          })
          .exactOptional(),
        short_code: z
          .string()
          .meta({
            description: 'Short Code for quick access of the canned response',
            examples: ['welcome'],
          })
          .exactOptional(),
      }),
    )
    .output(CannedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdCannedResponsesId: t.procedure
    .input(z.object({ account_id: z.int(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdCannedResponsesId: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        id: z.int(),
        content: z
          .string()
          .meta({
            description: 'Message content for canned response',
            examples: ['Hello, {{contact.name}}! Welcome to our service.'],
          })
          .exactOptional(),
        short_code: z
          .string()
          .meta({
            description: 'Short Code for quick access of the canned response',
            examples: ['welcome'],
          })
          .exactOptional(),
      }),
    )
    .output(CannedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCustomAttributeDefinitions: t.procedure
    .input(z.object({ account_id: z.int(), attribute_model: z.enum(['0', '1']) }))
    .output(z.array(CustomAttributeSchema).meta({ description: 'Array of all custom attributes' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdCustomAttributeDefinitions: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        attribute_display_name: z
          .string()
          .meta({ description: 'Attribute display name', examples: ['Custom Attribute'] })
          .exactOptional(),
        attribute_display_type: z
          .int()
          .meta({
            description:
              'Attribute display type (text- 0, number- 1, currency- 2, percent- 3, link- 4, date- 5, list- 6, checkbox- 7)',
            examples: [0],
          })
          .exactOptional(),
        attribute_description: z
          .string()
          .meta({ description: 'Attribute description', examples: ['This is a custom attribute'] })
          .exactOptional(),
        attribute_key: z
          .string()
          .meta({ description: 'Attribute unique key value', examples: ['custom_attribute'] })
          .exactOptional(),
        attribute_values: z
          .array(z.string())
          .meta({ description: 'Attribute values', examples: [['value1', 'value2']] })
          .exactOptional(),
        attribute_model: z
          .int()
          .meta({
            description: 'Attribute type(conversation_attribute- 0, contact_attribute- 1)',
            examples: [0],
          })
          .exactOptional(),
        regex_pattern: z
          .string()
          .meta({
            description:
              'Regex pattern (Only applicable for type- text). The regex pattern is used to validate the attribute value(s).',
            examples: ['^[a-zA-Z0-9]+$'],
          })
          .exactOptional(),
        regex_cue: z
          .string()
          .meta({
            description:
              'Regex cue message (Only applicable for type- text). The cue message is shown when the regex pattern is not matched.',
            examples: ['Please enter a valid value'],
          })
          .exactOptional(),
      }),
    )
    .output(CustomAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCustomAttributeDefinitionsId: t.procedure
    .input(z.object({ account_id: z.int(), id: z.int() }))
    .output(CustomAttributeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdCustomAttributeDefinitionsId: t.procedure
    .input(z.object({ account_id: z.int(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdCustomAttributeDefinitionsId: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        id: z.int(),
        attribute_display_name: z
          .string()
          .meta({ description: 'Attribute display name', examples: ['Custom Attribute'] })
          .exactOptional(),
        attribute_display_type: z
          .int()
          .meta({
            description:
              'Attribute display type (text- 0, number- 1, currency- 2, percent- 3, link- 4, date- 5, list- 6, checkbox- 7)',
            examples: [0],
          })
          .exactOptional(),
        attribute_description: z
          .string()
          .meta({ description: 'Attribute description', examples: ['This is a custom attribute'] })
          .exactOptional(),
        attribute_key: z
          .string()
          .meta({ description: 'Attribute unique key value', examples: ['custom_attribute'] })
          .exactOptional(),
        attribute_values: z
          .array(z.string())
          .meta({ description: 'Attribute values', examples: [['value1', 'value2']] })
          .exactOptional(),
        attribute_model: z
          .int()
          .meta({
            description: 'Attribute type(conversation_attribute- 0, contact_attribute- 1)',
            examples: [0],
          })
          .exactOptional(),
        regex_pattern: z
          .string()
          .meta({
            description:
              'Regex pattern (Only applicable for type- text). The regex pattern is used to validate the attribute value(s).',
            examples: ['^[a-zA-Z0-9]+$'],
          })
          .exactOptional(),
        regex_cue: z
          .string()
          .meta({
            description:
              'Regex cue message (Only applicable for type- text). The cue message is shown when the regex pattern is not matched.',
            examples: ['Please enter a valid value'],
          })
          .exactOptional(),
      }),
    )
    .output(CustomAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdContacts: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        sort: z
          .enum([
            'name',
            'email',
            'phone_number',
            'last_activity_at',
            '-name',
            '-email',
            '-phone_number',
            '-last_activity_at',
          ])
          .exactOptional(),
        page: z.int().default(1).exactOptional(),
      }),
    )
    .output(ContactsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdContacts: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        inbox_id: z
          .number()
          .meta({ description: 'ID of the inbox to which the contact belongs', examples: [1] }),
        name: z
          .string()
          .meta({ description: 'name of the contact', examples: ['Alice'] })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'email of the contact', examples: ['alice@acme.inc'] })
          .exactOptional(),
        blocked: z
          .boolean()
          .meta({ description: 'whether the contact is blocked or not', examples: [false] })
          .exactOptional(),
        phone_number: z
          .string()
          .meta({ description: 'phone number of the contact', examples: ['+123456789'] })
          .exactOptional(),
        avatar: z
          .file()
          .meta({
            description: 'Send the form data with the avatar image binary or use the avatar_url',
          })
          .exactOptional(),
        avatar_url: z
          .string()
          .meta({
            description: 'The url to a jpeg, png file for the contact avatar',
            examples: ['https://example.com/avatar.png'],
          })
          .exactOptional(),
        identifier: z
          .string()
          .meta({
            description: 'A unique identifier for the contact in external system',
            examples: ['1234567890'],
          })
          .exactOptional(),
        additional_attributes: z
          .object({})
          .meta({
            description:
              'An object where you can store additional attributes for contact. example {"type":"customer", "age":30}',
            examples: [{ type: 'customer', age: 30 }],
          })
          .exactOptional(),
        custom_attributes: z
          .object({})
          .meta({
            description:
              'An object where you can store custom attributes for contact. example {"type":"customer", "age":30}, this should have a valid custom attribute definition.',
            examples: [{}],
          })
          .exactOptional(),
      }),
    )
    .output(ExtendedContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdContactsId: t.procedure
    .input(z.object({ account_id: z.int(), id: z.number() }))
    .output(ContactShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AccountsAccountIdContactsId: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        id: z.number(),
        name: z
          .string()
          .meta({ description: 'name of the contact', examples: ['Alice'] })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'email of the contact', examples: ['alice@acme.inc'] })
          .exactOptional(),
        blocked: z
          .boolean()
          .meta({ description: 'whether the contact is blocked or not', examples: [false] })
          .exactOptional(),
        phone_number: z
          .string()
          .meta({ description: 'phone number of the contact', examples: ['+123456789'] })
          .exactOptional(),
        avatar: z
          .file()
          .meta({
            description: 'Send the form data with the avatar image binary or use the avatar_url',
          })
          .exactOptional(),
        avatar_url: z
          .string()
          .meta({
            description: 'The url to a jpeg, png file for the contact avatar',
            examples: ['https://example.com/avatar.png'],
          })
          .exactOptional(),
        identifier: z
          .string()
          .meta({
            description: 'A unique identifier for the contact in external system',
            examples: ['1234567890'],
          })
          .exactOptional(),
        additional_attributes: z
          .object({})
          .meta({
            description:
              'An object where you can store additional attributes for contact. example {"type":"customer", "age":30}',
            examples: [{ type: 'customer', age: 30 }],
          })
          .exactOptional(),
        custom_attributes: z
          .object({})
          .meta({
            description:
              'An object where you can store custom attributes for contact. example {"type":"customer", "age":30}, this should have a valid custom attribute definition.',
            examples: [{}],
          })
          .exactOptional(),
      }),
    )
    .output(ContactBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdContactsId: t.procedure
    .input(z.object({ account_id: z.int(), id: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdContactsIdConversations: t.procedure
    .input(z.object({ account_id: z.int(), id: z.number() }))
    .output(ContactConversationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdContactsIdLabels: t.procedure
    .input(z.object({ account_id: z.int(), id: z.number() }))
    .output(ContactLabelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdContactsIdLabels: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        id: z.number(),
        labels: z
          .array(z.string())
          .meta({
            description: 'Array of labels (comma-separated strings)',
            examples: [['support', 'billing']],
          }),
      }),
    )
    .output(ContactLabelsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdContactsSearch: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        q: z.string().exactOptional(),
        sort: z
          .enum([
            'name',
            'email',
            'phone_number',
            'last_activity_at',
            '-name',
            '-email',
            '-phone_number',
            '-last_activity_at',
          ])
          .exactOptional(),
        page: z.int().default(1).exactOptional(),
      }),
    )
    .output(ContactsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdContactsFilter: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        page: z.number().exactOptional(),
        payload: z
          .array(
            z.object({
              attribute_key: z
                .string()
                .meta({ description: 'filter attribute name' })
                .exactOptional(),
              filter_operator: z
                .enum(['equal_to', 'not_equal_to', 'contains', 'does_not_contain'])
                .meta({ description: 'filter operator name' })
                .exactOptional(),
              values: z
                .array(z.string())
                .meta({ description: 'array of the attribute values to filter' })
                .exactOptional(),
              timezone: z
                .string()
                .meta({
                  description:
                    'IANA timezone for created_at and last_activity_at date comparisons, including days_before. Omit to retain UTC behavior. Date-only custom attributes are not converted.',
                  examples: ['America/Sao_Paulo'],
                })
                .exactOptional(),
              query_operator: z
                .enum(['AND', 'OR'])
                .meta({ description: 'query operator name' })
                .exactOptional(),
            }),
          )
          .meta({
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(ContactsListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdContactsIdContactInboxes: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        id: z.number(),
        inbox_id: z.number().meta({ description: 'The ID of the inbox', examples: [1] }),
        source_id: z.string().meta({ description: 'Contact Inbox Source Id' }).exactOptional(),
      }),
    )
    .output(ContactInboxesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdContactsIdContactableInboxes: t.procedure
    .input(z.object({ account_id: z.int(), id: z.number() }))
    .output(ContactableInboxesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdDataExports: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        column_names: z
          .array(z.string())
          .default(['id', 'name', 'email', 'phone_number', 'labels'])
          .meta({
            description:
              'Contact column names to export. Omitted or empty uses the default columns.',
          })
          .exactOptional(),
        payload: z
          .array(
            z.strictObject({
              attribute_key: z.string(),
              attribute_model: z.string().nullable().exactOptional(),
              filter_operator: z.string(),
              query_operator: z.string().nullable().exactOptional(),
              custom_attribute_type: z.string().nullable().exactOptional(),
              values: z
                .array(z.union([z.string(), z.number(), z.boolean()]))
                .meta({
                  description:
                    'Values must match the selected attribute and operator; text attributes require strings.',
                }),
              timezone: z
                .string()
                .meta({ description: 'IANA timezone for date filters. Omit to use UTC.' })
                .exactOptional(),
            }),
          )
          .meta({
            description:
              'Contact filters, using the same format as POST /contacts/filter. A non-empty payload takes precedence over label.',
          })
          .exactOptional(),
        label: z
          .string()
          .meta({
            description:
              'An existing account label to select contacts when payload is absent or empty. Empty selects all resolved contacts.',
          })
          .exactOptional(),
        scope_name: z
          .string()
          .meta({ description: 'Display name for the selection. Does not filter contacts.' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.int(),
        name: z.string().meta({ examples: ['Contacts - 2026-11-09'] }),
        data_type: z.literal('contacts'),
        status: z.enum(['pending', 'processing', 'completed', 'failed']),
        export_options: z
          .object({})
          .meta({
            description:
              'Validated body options with default columns filled in and duplicate columns removed.',
          }),
        processed_records: z.int(),
        total_records: z.int().nullable().exactOptional(),
        error_message: z.string().nullable().exactOptional(),
        initiated_by: z
          .object({
            id: z.int().exactOptional(),
            name: z.string().exactOptional(),
            email: z.string().exactOptional(),
          })
          .nullable()
          .exactOptional(),
        created_at: z.iso.datetime({ offset: true }).exactOptional(),
        updated_at: z.iso.datetime({ offset: true }).exactOptional(),
        started_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        completed_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        artifacts_expired_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
        stalled: z.boolean().exactOptional(),
        downloadable: z.boolean(),
        can_rerun: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdActionsContactMerge: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        base_contact_id: z
          .int()
          .meta({
            description: 'ID of the contact that will remain after the merge and receive all data',
            examples: [1],
          }),
        mergee_contact_id: z
          .int()
          .meta({
            description: 'ID of the contact that will be merged into the base contact and deleted',
            examples: [2],
          }),
      }),
    )
    .output(ContactBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdAutomationRules: t.procedure
    .input(z.object({ account_id: z.int(), page: z.int().default(1).exactOptional() }))
    .output(AutomationRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdAutomationRules: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        name: z
          .string()
          .meta({ description: 'Rule name', examples: ['Add label on message create event'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The description about the automation and actions',
            examples: [
              'Add label support and sales on message create event if incoming message content contains text help',
            ],
          })
          .exactOptional(),
        event_name: z
          .enum([
            'conversation_created',
            'conversation_updated',
            'conversation_resolved',
            'message_created',
          ])
          .meta({
            description: 'The event when you want to execute the automation actions',
            examples: ['message_created'],
          })
          .exactOptional(),
        active: z.boolean().meta({ description: 'Enable/disable automation rule' }).exactOptional(),
        actions: z
          .array(
            z
              .object({})
              .meta({ examples: [{ action_name: 'add_label', action_params: ['support'] }] }),
          )
          .meta({
            description:
              'Array of actions which you want to perform when condition matches, e.g add label support if message contains content help.',
          })
          .exactOptional(),
        conditions: z
          .array(
            z
              .object({})
              .meta({
                examples: [
                  {
                    attribute_key: 'content',
                    filter_operator: 'contains',
                    query_operator: 'OR',
                    values: ['help'],
                  },
                ],
              }),
          )
          .meta({
            description:
              'Array of conditions on which conversation filter would work, e.g message content contains text help.',
          })
          .exactOptional(),
      }),
    )
    .output(AutomationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdAutomationRulesId: t.procedure
    .input(z.object({ account_id: z.int(), id: z.int() }))
    .output(AutomationRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdAutomationRulesId: t.procedure
    .input(z.object({ account_id: z.int(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdAutomationRulesId: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        id: z.int(),
        name: z
          .string()
          .meta({ description: 'Rule name', examples: ['Add label on message create event'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The description about the automation and actions',
            examples: [
              'Add label support and sales on message create event if incoming message content contains text help',
            ],
          })
          .exactOptional(),
        event_name: z
          .enum([
            'conversation_created',
            'conversation_updated',
            'conversation_resolved',
            'message_created',
          ])
          .meta({
            description: 'The event when you want to execute the automation actions',
            examples: ['message_created'],
          })
          .exactOptional(),
        active: z.boolean().meta({ description: 'Enable/disable automation rule' }).exactOptional(),
        actions: z
          .array(
            z
              .object({})
              .meta({ examples: [{ action_name: 'add_label', action_params: ['support'] }] }),
          )
          .meta({
            description:
              'Array of actions which you want to perform when condition matches, e.g add label support if message contains content help.',
          })
          .exactOptional(),
        conditions: z
          .array(
            z
              .object({})
              .meta({
                examples: [
                  {
                    attribute_key: 'content',
                    filter_operator: 'contains',
                    query_operator: 'OR',
                    values: ['help'],
                  },
                ],
              }),
          )
          .meta({
            description:
              'Array of conditions on which conversation filter would work, e.g message content contains text help.',
          })
          .exactOptional(),
      }),
    )
    .output(AutomationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdPortals: t.procedure
    .input(z.object({ account_id: z.int() }))
    .output(PortalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdPortals: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        color: z
          .string()
          .meta({
            description: 'Header color for help-center in hex format',
            examples: ['#FFFFFF'],
          })
          .exactOptional(),
        custom_domain: z
          .string()
          .meta({
            description: 'Custom domain to display help center.',
            examples: ['chatwoot.help'],
          })
          .exactOptional(),
        header_text: z
          .string()
          .meta({ description: 'Help center header', examples: ['Handbook'] })
          .exactOptional(),
        homepage_link: z
          .string()
          .meta({ description: 'link to main dashboard', examples: ['https://www.chatwoot.com/'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name for the portal', examples: ['Handbook'] })
          .exactOptional(),
        page_title: z
          .string()
          .meta({ description: 'Page title for the portal', examples: ['Handbook'] })
          .exactOptional(),
        slug: z
          .string()
          .meta({ description: 'Slug for the portal to display in link', examples: ['handbook'] })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ description: 'Status to check if portal is live', examples: [false] })
          .exactOptional(),
        config: z
          .object({})
          .meta({
            description: 'Configuration about supporting locales',
            examples: [{ allowed_locales: ['en', 'es'], default_locale: 'en' }],
          })
          .exactOptional(),
      }),
    )
    .output(PortalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdPortalsPortalSlug: t.procedure
    .input(z.object({ account_id: z.int(), portal_slug: z.string() }))
    .output(PortalItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdPortalsPortalSlug: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        portal_slug: z.string(),
        color: z
          .string()
          .meta({
            description: 'Header color for help-center in hex format',
            examples: ['#FFFFFF'],
          })
          .exactOptional(),
        custom_domain: z
          .string()
          .meta({
            description: 'Custom domain to display help center.',
            examples: ['chatwoot.help'],
          })
          .exactOptional(),
        header_text: z
          .string()
          .meta({ description: 'Help center header', examples: ['Handbook'] })
          .exactOptional(),
        homepage_link: z
          .string()
          .meta({ description: 'link to main dashboard', examples: ['https://www.chatwoot.com/'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name for the portal', examples: ['Handbook'] })
          .exactOptional(),
        page_title: z
          .string()
          .meta({ description: 'Page title for the portal', examples: ['Handbook'] })
          .exactOptional(),
        slug: z
          .string()
          .meta({ description: 'Slug for the portal to display in link', examples: ['handbook'] })
          .exactOptional(),
        archived: z
          .boolean()
          .meta({ description: 'Status to check if portal is live', examples: [false] })
          .exactOptional(),
        config: z
          .object({})
          .meta({
            description: 'Configuration about supporting locales',
            examples: [{ allowed_locales: ['en', 'es'], default_locale: 'en' }],
          })
          .exactOptional(),
      }),
    )
    .output(PortalSingleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdPortalsPortalSlugCategories: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        portal_slug: z.string(),
        name: z
          .string()
          .meta({ description: 'The name of the category', examples: ['Category Name'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'A description for the category',
            examples: ['Category description'],
          })
          .exactOptional(),
        position: z
          .int()
          .meta({ description: 'Category position in the portal list to sort', examples: [1] })
          .exactOptional(),
        slug: z
          .string()
          .meta({ description: 'The category slug used in the URL', examples: ['category-name'] })
          .exactOptional(),
        locale: z
          .string()
          .meta({ description: 'The locale of the category', examples: ['en'] })
          .exactOptional(),
        icon: z
          .string()
          .meta({ description: 'The icon of the category as a string (emoji)', examples: ['📚'] })
          .exactOptional(),
        parent_category_id: z
          .int()
          .meta({
            description:
              'To define parent category, e.g product documentation has multiple level features in sales category or in engineering category.',
            examples: [1],
          })
          .exactOptional(),
        associated_category_id: z
          .int()
          .meta({
            description:
              'To associate similar categories to each other, e.g same category of product documentation in different languages',
            examples: [2],
          })
          .exactOptional(),
      }),
    )
    .output(CategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdPortalsPortalSlugArticles: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        portal_slug: z.string(),
        title: z
          .string()
          .meta({ description: 'The title of the article', examples: ['Article Title'] })
          .exactOptional(),
        slug: z
          .string()
          .meta({ description: 'The slug of the article', examples: ['article-title'] })
          .exactOptional(),
        position: z
          .int()
          .meta({ description: 'article position in category', examples: [1] })
          .exactOptional(),
        content: z
          .string()
          .meta({
            description: 'The text content.',
            examples: ['This is the content of the article'],
          })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The description of the article',
            examples: ['This is the description of the article'],
          })
          .exactOptional(),
        category_id: z
          .int()
          .meta({ description: 'The category id of the article', examples: [1] })
          .exactOptional(),
        author_id: z
          .int()
          .meta({ description: 'The author agent id of the article', examples: [1] })
          .exactOptional(),
        associated_article_id: z
          .int()
          .meta({
            description:
              'To associate similar articles to each other, e.g to provide the link for the reference.',
            examples: [2],
          })
          .exactOptional(),
        status: z
          .int()
          .meta({
            description: 'The status of the article. 0 for draft, 1 for published, 2 for archived',
            examples: [1],
          })
          .exactOptional(),
        locale: z
          .string()
          .meta({ description: 'The locale of the article', examples: ['en'] })
          .exactOptional(),
        meta: z
          .object({})
          .meta({
            description: 'Use for search',
            examples: [
              {
                tags: ['article_name'],
                title: 'article title',
                description: 'article description',
              },
            ],
          })
          .exactOptional(),
      }),
    )
    .output(ArticleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdConversationsMeta: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        status: z
          .enum(['all', 'open', 'resolved', 'pending', 'snoozed'])
          .default('open')
          .exactOptional(),
        q: z.string().exactOptional(),
        inbox_id: z.int().exactOptional(),
        team_id: z.int().exactOptional(),
        labels: z.array(z.string()).exactOptional(),
      }),
    )
    .output(
      z.object({
        meta: z
          .object({
            mine_count: z.number().exactOptional(),
            unassigned_count: z.number().exactOptional(),
            assigned_count: z.number().exactOptional(),
            all_count: z.number().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdConversations: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        assignee_type: z
          .enum(['me', 'unassigned', 'all', 'assigned'])
          .default('all')
          .exactOptional(),
        status: z
          .enum(['all', 'open', 'resolved', 'pending', 'snoozed'])
          .default('open')
          .exactOptional(),
        sort_by: z
          .enum([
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
          ])
          .default('last_activity_at_desc')
          .exactOptional(),
        q: z.string().exactOptional(),
        inbox_id: z.int().exactOptional(),
        team_id: z.int().exactOptional(),
        labels: z.array(z.string()).exactOptional(),
        page: z.int().default(1).exactOptional(),
      }),
    )
    .output(ConversationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversations: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        source_id: z
          .string()
          .meta({ description: 'Conversation source id', examples: ['1234567890'] }),
        inbox_id: z
          .int()
          .meta({
            description:
              'Id of inbox in which the conversation is created <br/> Allowed Inbox Types: Website, Phone, Api, Email',
            examples: [1],
          })
          .exactOptional(),
        contact_id: z
          .int()
          .meta({ description: 'Contact Id for which conversation is created', examples: [1] })
          .exactOptional(),
        additional_attributes: z
          .object({})
          .meta({
            description: 'Lets you specify attributes like browser information',
            examples: [
              {
                browser: 'Chrome',
                browser_version: '89.0.4389.82',
                os: 'Windows',
                os_version: '10',
              },
            ],
          })
          .exactOptional(),
        custom_attributes: z
          .object({})
          .meta({
            description:
              'The object to save custom attributes for conversation, accepts custom attributes key and value',
            examples: [{ attribute_key: 'attribute_value', priority_conversation_number: 3 }],
          })
          .exactOptional(),
        status: z
          .enum(['open', 'resolved', 'pending'])
          .meta({
            description: "Specify the conversation whether it's pending, open, closed",
            examples: ['open'],
          })
          .exactOptional(),
        assignee_id: z
          .int()
          .meta({ description: 'Agent Id for assigning a conversation to an agent', examples: [1] })
          .exactOptional(),
        team_id: z
          .int()
          .meta({ description: 'Team Id for assigning a conversation to a team\\', examples: [1] })
          .exactOptional(),
        snoozed_until: z.iso
          .datetime({ offset: true })
          .meta({ description: 'Snoozed until date time', examples: ['2030-07-21T17:32:28Z'] })
          .exactOptional(),
        message: z
          .object({
            content: z
              .string()
              .meta({
                description: 'The content of the message',
                examples: ['Hello, how can I help you?'],
              }),
            template_params: z
              .object({
                name: z
                  .string()
                  .meta({
                    description: 'Name of the template',
                    examples: ['sample_issue_resolution'],
                  })
                  .exactOptional(),
                category: z
                  .string()
                  .meta({ description: 'Category of the template', examples: ['UTILITY'] })
                  .exactOptional(),
                language: z
                  .string()
                  .meta({ description: 'Language of the template', examples: ['en_US'] })
                  .exactOptional(),
                processed_params: z
                  .object({})
                  .meta({
                    description: 'The processed param values for template variables in template',
                    examples: [{ '1': 'Chatwoot' }],
                  })
                  .exactOptional(),
              })
              .meta({
                description: 'The template params for the message in case of whatsapp Channel',
              })
              .exactOptional(),
          })
          .meta({ description: 'The initial message to be sent to the conversation' })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        id: z.number().meta({ description: 'ID of the conversation' }).exactOptional(),
        account_id: z.number().meta({ description: 'Account Id' }).exactOptional(),
        inbox_id: z.number().meta({ description: 'ID of the inbox' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsFilter: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        page: z.number().exactOptional(),
        sort_by: z
          .enum([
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
          ])
          .default('last_activity_at_desc')
          .exactOptional(),
        payload: z
          .array(
            z.object({
              attribute_key: z
                .string()
                .meta({ description: 'filter attribute name' })
                .exactOptional(),
              filter_operator: z
                .enum(['equal_to', 'not_equal_to', 'contains', 'does_not_contain'])
                .meta({ description: 'filter operator name' })
                .exactOptional(),
              values: z
                .array(z.string())
                .meta({ description: 'array of the attribute values to filter' })
                .exactOptional(),
              timezone: z
                .string()
                .meta({
                  description:
                    'IANA timezone for created_at and last_activity_at date comparisons, including days_before. Omit to retain UTC behavior. Date-only custom attributes are not converted.',
                  examples: ['America/Sao_Paulo'],
                })
                .exactOptional(),
              query_operator: z
                .enum(['AND', 'OR'])
                .meta({ description: 'query operator name' })
                .exactOptional(),
            }),
          )
          .meta({
            examples: [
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
          })
          .exactOptional(),
      }),
    )
    .output(ConversationListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdConversationsConversationId: t.procedure
    .input(z.object({ account_id: z.int(), conversation_id: z.int() }))
    .output(ConversationShowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdConversationsConversationId: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        conversation_id: z.int(),
        priority: z
          .enum(['urgent', 'high', 'medium', 'low'])
          .nullable()
          .meta({
            description: 'The priority of the conversation. Set to null to clear the priority.',
            examples: ['high'],
          })
          .exactOptional(),
        sla_policy_id: z
          .number()
          .meta({
            description: 'The ID of the SLA policy (Available only in Enterprise edition)',
            examples: [1],
          })
          .exactOptional(),
      }),
    )
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdToggleStatus: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        conversation_id: z.int(),
        status: z
          .enum(['open', 'resolved', 'pending', 'snoozed'])
          .meta({ description: 'The status of the conversation', examples: ['open'] }),
        snoozed_until: z
          .number()
          .meta({
            description:
              'When status is `snoozed`, schedule the reopen time as a Unix timestamp in seconds. If not provided, the conversation is snoozed until the next customer reply. The conversation always reopens when the customer replies.',
            examples: [1757506877],
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        meta: z.object({}).exactOptional(),
        payload: z
          .object({
            success: z.boolean().exactOptional(),
            current_status: z.enum(['open', 'resolved', 'pending', 'snoozed']).exactOptional(),
            conversation_id: z.number().exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdTogglePriority: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        conversation_id: z.int(),
        priority: z
          .enum(['urgent', 'high', 'medium', 'low'])
          .nullable()
          .meta({
            description:
              'The priority of the conversation. Omit or set to null to clear the priority.',
            examples: ['high'],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdToggleTypingStatus: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        conversation_id: z.int(),
        typing_status: z
          .enum(['on', 'off'])
          .meta({ description: 'Typing status to set.', examples: ['on'] }),
        is_private: z
          .boolean()
          .meta({
            description: 'Whether the typing event is for private notes.',
            examples: [false],
          })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdUpdateLastSeen: t.procedure
    .input(z.object({ account_id: z.int(), conversation_id: z.int() }))
    .output(ConversationShowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdCustomAttributes: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        conversation_id: z.int(),
        custom_attributes: z
          .object({})
          .meta({
            description: 'The custom attributes to be set for the conversation',
            examples: [{ order_id: '12345', previous_conversation: '67890' }],
          }),
        merge: z
          .boolean()
          .default(false)
          .meta({
            description:
              'When true, only the keys sent in `custom_attributes` are updated and the remaining keys are kept intact. When false (default), the whole custom attributes hash is replaced. Use the destroy_custom_attributes endpoint to remove keys.',
          })
          .exactOptional(),
      }),
    )
    .output(
      z.object({
        custom_attributes: z
          .object({})
          .meta({ description: 'The custom attributes of the conversation' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdDestroyCustomAttributes: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        conversation_id: z.int(),
        custom_attributes: z
          .array(z.string())
          .meta({
            description: 'The list of custom attribute keys to remove from the conversation',
            examples: [['order_id', 'previous_conversation']],
          }),
      }),
    )
    .output(
      z.object({
        custom_attributes: z
          .object({})
          .meta({ description: 'The remaining custom attributes of the conversation' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdAssignments: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        conversation_id: z.int(),
        assignee_id: z
          .number()
          .meta({ description: 'Id of the assignee user', examples: [1] })
          .exactOptional(),
        team_id: z
          .number()
          .meta({
            description:
              'Id of the team. If the assignee_id is present, this param would be ignored',
            examples: [1],
          })
          .exactOptional(),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdConversationsConversationIdLabels: t.procedure
    .input(z.object({ account_id: z.int(), conversation_id: z.int() }))
    .output(ConversationLabelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdLabels: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        conversation_id: z.int(),
        labels: z
          .array(z.string())
          .meta({
            description: 'Array of labels (comma-separated strings)',
            examples: [['support', 'billing']],
          }),
      }),
    )
    .output(ConversationLabelsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdConversationsConversationIdReportingEvents: t.procedure
    .input(z.object({ account_id: z.int(), conversation_id: z.int() }))
    .output(
      z
        .array(ReportingEventSchema)
        .meta({ description: 'Array of reporting events for the conversation' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdBrandedEmailLayout: t.procedure
    .input(z.object({ account_id: z.int() }))
    .output(BrandedEmailLayoutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdBrandedEmailLayout: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        branded_email_layout: z
          .string()
          .max(262144)
          .nullable()
          .meta({
            description:
              'Account-scoped Liquid HTML layout for branded email replies. Maximum length is 262,144 characters. Blank or null removes the account override.',
            examples: ['<html><body>{{ content_for_layout }}</body></html>'],
          })
          .exactOptional(),
      }),
    )
    .output(BrandedEmailLayoutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdInboxes: t.procedure
    .input(z.object({ account_id: z.int() }))
    .output(
      z.object({
        payload: z.array(InboxSchema).meta({ description: 'Array of inboxes' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdInboxes: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        name: z
          .string()
          .meta({ description: 'The name of the inbox.', examples: ['Support'] })
          .exactOptional(),
        avatar: z.file().meta({ description: 'Image file for avatar.' }).exactOptional(),
        greeting_enabled: z
          .boolean()
          .meta({ description: 'Enable greeting message.', examples: [true] })
          .exactOptional(),
        greeting_message: z
          .string()
          .meta({
            description: 'Greeting message to send when greeting messages are enabled.',
            examples: ['Hello, how can I help you?'],
          })
          .exactOptional(),
        enable_email_collect: z
          .boolean()
          .meta({
            description: 'Enable email collection.\n\nAvailable for: `Website`\n',
            examples: [true],
          })
          .exactOptional(),
        csat_survey_enabled: z
          .boolean()
          .meta({ description: 'Enable CSAT survey.', examples: [true] })
          .exactOptional(),
        csat_config: z
          .object({
            response_window_days: z
              .int()
              .min(1)
              .default(14)
              .meta({
                description:
                  'Number of elapsed days after the survey is sent during which responses and changes are accepted. Applies to outstanding surveys too.',
                examples: [1],
              })
              .exactOptional(),
            display_type: z
              .enum(['emoji', 'star'])
              .meta({ description: 'Display style for the CSAT survey.', examples: ['emoji'] })
              .exactOptional(),
            message: z
              .string()
              .meta({
                description: 'Message shown with the CSAT survey.',
                examples: ['Please rate your conversation'],
              })
              .exactOptional(),
            button_text: z
              .string()
              .meta({
                description: 'Text shown on the CSAT survey button.',
                examples: ['Please rate us'],
              })
              .exactOptional(),
            language: z
              .string()
              .meta({ description: 'Language code for the CSAT survey.', examples: ['en'] })
              .exactOptional(),
            survey_rules: z
              .object({
                operator: z
                  .string()
                  .meta({ examples: ['contains'] })
                  .exactOptional(),
                values: z
                  .array(z.string())
                  .meta({ examples: [['billing']] })
                  .exactOptional(),
              })
              .meta({ description: 'Rules that decide when to show the CSAT survey.' })
              .exactOptional(),
          })
          .meta({ description: 'CSAT survey configuration.' })
          .exactOptional(),
        enable_auto_assignment: z
          .boolean()
          .meta({ description: 'Enable Auto Assignment.', examples: [true] })
          .exactOptional(),
        working_hours_enabled: z
          .boolean()
          .meta({ description: 'Enable working hours.', examples: [true] })
          .exactOptional(),
        out_of_office_message: z
          .string()
          .meta({
            description: 'Out of office message to send outside working hours.',
            examples: [
              'We are currently out of office. Please leave a message and we will get back to you.',
            ],
          })
          .exactOptional(),
        timezone: z
          .string()
          .meta({ description: 'Timezone of the inbox.', examples: ['America/New_York'] })
          .exactOptional(),
        allow_messages_after_resolved: z
          .boolean()
          .meta({
            description:
              'Allow messages after conversation is resolved.\n\nAvailable for: `Website`\n',
            examples: [true],
          })
          .exactOptional(),
        lock_to_single_conversation: z
          .boolean()
          .meta({
            description:
              'Lock contact messages to a single active conversation.\n\nAvailable for: `API` `LINE` `Telegram` `WhatsApp` `SMS`\n',
            examples: [true],
          })
          .exactOptional(),
        portal_id: z
          .int()
          .meta({
            description: 'Id of the help center portal to attach to the inbox.',
            examples: [1],
          })
          .exactOptional(),
        sender_name_type: z
          .enum(['friendly', 'professional'])
          .meta({
            description:
              'Sender name type for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
            examples: ['friendly'],
          })
          .exactOptional(),
        business_name: z
          .string()
          .meta({
            description:
              'Business name for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
            examples: ['My Business'],
          })
          .exactOptional(),
        channel: z
          .xor([
            z.intersection(
              InboxCreateWebWidgetChannelPayloadSchema,
              z.object({ type: z.literal('web_widget') }),
            ),
            z.intersection(
              InboxCreateApiChannelPayloadSchema,
              z.object({ type: z.literal('api') }),
            ),
            z.intersection(
              InboxCreateEmailChannelPayloadSchema,
              z.object({ type: z.literal('email') }),
            ),
            z.intersection(
              InboxCreateLineChannelPayloadSchema,
              z.object({ type: z.literal('line') }),
            ),
            z.intersection(
              InboxCreateTelegramChannelPayloadSchema,
              z.object({ type: z.literal('telegram') }),
            ),
            z.intersection(
              InboxCreateWhatsappChannelPayloadSchema,
              z.object({ type: z.literal('whatsapp') }),
            ),
            z.intersection(
              InboxCreateSmsChannelPayloadSchema,
              z.object({ type: z.literal('sms') }),
            ),
          ])
          .exactOptional(),
      }),
    )
    .output(InboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdInboxesId: t.procedure
    .input(z.object({ account_id: z.int(), id: z.number() }))
    .output(InboxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdInboxesId: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        id: z.number(),
        name: z
          .string()
          .meta({ description: 'The name of the inbox.', examples: ['Support'] })
          .exactOptional(),
        avatar: z.file().meta({ description: 'Image file for avatar.' }).exactOptional(),
        greeting_enabled: z
          .boolean()
          .meta({ description: 'Enable greeting message.', examples: [true] })
          .exactOptional(),
        greeting_message: z
          .string()
          .meta({
            description: 'Greeting message to send when greeting messages are enabled.',
            examples: ['Hello, how can I help you?'],
          })
          .exactOptional(),
        enable_email_collect: z
          .boolean()
          .meta({
            description: 'Enable email collection.\n\nAvailable for: `Website`\n',
            examples: [true],
          })
          .exactOptional(),
        csat_survey_enabled: z
          .boolean()
          .meta({ description: 'Enable CSAT survey.', examples: [true] })
          .exactOptional(),
        csat_config: z
          .object({
            response_window_days: z
              .int()
              .min(1)
              .default(14)
              .meta({
                description:
                  'Number of elapsed days after the survey is sent during which responses and changes are accepted. Applies to outstanding surveys too.',
                examples: [1],
              })
              .exactOptional(),
            display_type: z
              .enum(['emoji', 'star'])
              .meta({ description: 'Display style for the CSAT survey.', examples: ['emoji'] })
              .exactOptional(),
            message: z
              .string()
              .meta({
                description: 'Message shown with the CSAT survey.',
                examples: ['Please rate your conversation'],
              })
              .exactOptional(),
            button_text: z
              .string()
              .meta({
                description: 'Text shown on the CSAT survey button.',
                examples: ['Please rate us'],
              })
              .exactOptional(),
            language: z
              .string()
              .meta({ description: 'Language code for the CSAT survey.', examples: ['en'] })
              .exactOptional(),
            survey_rules: z
              .object({
                operator: z
                  .string()
                  .meta({ examples: ['contains'] })
                  .exactOptional(),
                values: z
                  .array(z.string())
                  .meta({ examples: [['billing']] })
                  .exactOptional(),
              })
              .meta({ description: 'Rules that decide when to show the CSAT survey.' })
              .exactOptional(),
          })
          .meta({ description: 'CSAT survey configuration.' })
          .exactOptional(),
        enable_auto_assignment: z
          .boolean()
          .meta({ description: 'Enable Auto Assignment.', examples: [true] })
          .exactOptional(),
        working_hours_enabled: z
          .boolean()
          .meta({ description: 'Enable working hours.', examples: [true] })
          .exactOptional(),
        out_of_office_message: z
          .string()
          .meta({
            description: 'Out of office message to send outside working hours.',
            examples: [
              'We are currently out of office. Please leave a message and we will get back to you.',
            ],
          })
          .exactOptional(),
        timezone: z
          .string()
          .meta({ description: 'Timezone of the inbox.', examples: ['America/New_York'] })
          .exactOptional(),
        allow_messages_after_resolved: z
          .boolean()
          .meta({
            description:
              'Allow messages after conversation is resolved.\n\nAvailable for: `Website`\n',
            examples: [true],
          })
          .exactOptional(),
        lock_to_single_conversation: z
          .boolean()
          .meta({
            description:
              'Lock contact messages to a single active conversation.\n\nAvailable for: `API` `LINE` `Telegram` `WhatsApp` `SMS`\n',
            examples: [true],
          })
          .exactOptional(),
        portal_id: z
          .int()
          .meta({
            description: 'Id of the help center portal to attach to the inbox.',
            examples: [1],
          })
          .exactOptional(),
        sender_name_type: z
          .enum(['friendly', 'professional'])
          .meta({
            description:
              'Sender name type for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
            examples: ['friendly'],
          })
          .exactOptional(),
        business_name: z
          .string()
          .meta({
            description:
              'Business name for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
            examples: ['My Business'],
          })
          .exactOptional(),
        branded_email_layout: z
          .string()
          .max(262144)
          .nullable()
          .meta({
            description:
              'Liquid HTML layout for outbound email replies. Must include `{{ content_for_layout }}` and be 262,144 characters or shorter.\n\nAvailable for: `Email`\n',
            examples: ['<html><body>{{ content_for_layout }}</body></html>'],
          })
          .exactOptional(),
        channel: z
          .union([
            InboxUpdateWebWidgetChannelPayloadSchema,
            InboxUpdateApiChannelPayloadSchema,
            InboxUpdateEmailChannelPayloadSchema,
            InboxUpdateLineChannelPayloadSchema,
            InboxUpdateTelegramChannelPayloadSchema,
            InboxUpdateWhatsappChannelPayloadSchema,
            InboxUpdateSmsChannelPayloadSchema,
          ])
          .exactOptional(),
      }),
    )
    .output(InboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdInboxesIdMessageTemplates: t.procedure
    .input(z.object({ account_id: z.int(), id: z.number(), name: z.string().exactOptional() }))
    .output(
      z.object({
        payload: z
          .array(z.any())
          .meta({
            description: 'Native or Twilio WhatsApp message templates available for the inbox',
          })
          .exactOptional(),
        meta: z
          .object({
            last_sync_attempt_at: z.iso
              .datetime({ offset: true })
              .nullable()
              .meta({ description: 'Time when template synchronization was last attempted' })
              .exactOptional(),
          })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdInboxesIdAgentBot: t.procedure
    .input(z.object({ account_id: z.int(), id: z.number() }))
    .output(AgentBotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdInboxesIdSetAgentBot: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        id: z.number(),
        agent_bot: z.number().meta({ description: 'Agent bot ID', examples: [1] }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdInboxMembersInboxId: t.procedure
    .input(z.object({ account_id: z.int(), inbox_id: z.int() }))
    .output(
      z.object({
        payload: z
          .array(AgentSchema)
          .meta({ description: 'Array of all active agents' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdInboxMembers: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        inbox_id: z.int().meta({ description: 'The ID of the inbox', examples: [1] }),
        user_ids: z
          .array(z.int())
          .meta({ description: 'IDs of users to be added to the inbox', examples: [[1]] }),
      }),
    )
    .output(
      z.object({
        payload: z
          .array(AgentSchema)
          .meta({ description: 'Array of all active agents' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdInboxMembers: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        inbox_id: z.string().meta({ description: 'The ID of the inbox' }),
        user_ids: z
          .array(z.int())
          .meta({ description: 'IDs of users to be deleted from the inbox' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdInboxMembers: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        inbox_id: z.string().meta({ description: 'The ID of the inbox', examples: [1] }),
        user_ids: z
          .array(z.int())
          .meta({ description: 'IDs of users to be added to the inbox', examples: [[1]] }),
      }),
    )
    .output(
      z.object({
        payload: z
          .array(AgentSchema)
          .meta({ description: 'Array of all active agents' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdLabels: t.procedure
    .input(z.object({ account_id: z.int() }))
    .output(
      z.object({
        payload: z.array(LabelSchema).meta({ description: 'Array of labels' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdLabels: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        title: z
          .string()
          .meta({ description: 'The label title', examples: ['support'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'A short description for the label',
            examples: ['Conversations that need support follow-up'],
          })
          .exactOptional(),
        color: z
          .string()
          .meta({ description: 'Hex color code for the label', examples: ['#1f93ff'] })
          .exactOptional(),
        show_on_sidebar: z
          .boolean()
          .meta({ description: 'Whether the label should appear in the sidebar', examples: [true] })
          .exactOptional(),
      }),
    )
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdLabelsId: t.procedure
    .input(z.object({ account_id: z.int(), id: z.number() }))
    .output(LabelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdLabelsId: t.procedure
    .input(z.object({ account_id: z.int(), id: z.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdLabelsId: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        id: z.number(),
        title: z
          .string()
          .meta({ description: 'The label title', examples: ['support'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'A short description for the label',
            examples: ['Conversations that need support follow-up'],
          })
          .exactOptional(),
        color: z
          .string()
          .meta({ description: 'Hex color code for the label', examples: ['#1f93ff'] })
          .exactOptional(),
        show_on_sidebar: z
          .boolean()
          .meta({ description: 'Whether the label should appear in the sidebar', examples: [true] })
          .exactOptional(),
      }),
    )
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdConversationsConversationIdMessages: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        conversation_id: z.int(),
        after: z.int().exactOptional(),
        before: z.int().exactOptional(),
      }),
    )
    .output(
      z.object({
        meta: z
          .object({
            labels: z.array(z.string()).exactOptional(),
            additional_attributes: z.object({}).exactOptional(),
            contact: ContactSchema.exactOptional(),
            assignee: AgentSchema.exactOptional(),
            agent_last_seen_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
            assignee_last_seen_at: z.iso.datetime({ offset: true }).nullable().exactOptional(),
          })
          .exactOptional(),
        payload: z.array(MessageSchema).meta({ description: 'Array of messages' }).exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdMessages: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        conversation_id: z.int(),
        content: z
          .string()
          .meta({
            description: 'The content of the message',
            examples: ['Hello, how can I help you?'],
          }),
        message_type: z
          .enum(['outgoing', 'incoming'])
          .meta({ description: 'The type of the message', examples: ['outgoing'] })
          .exactOptional(),
        private: z
          .boolean()
          .meta({ description: 'Flag to identify if it is a private note', examples: [false] })
          .exactOptional(),
        content_type: z
          .enum(['text', 'input_email', 'cards', 'input_select', 'form', 'article'])
          .meta({ description: 'Content type of the message', examples: ['text'] })
          .exactOptional(),
        content_attributes: z
          .object({})
          .meta({
            description:
              'Attributes based on the content type. For `input_select`, provide an `items` array with\n`title`, `value`, and optional `description`. WhatsApp list messages use `description`\nas the row subtitle when present.\n\nFor replies, set `in_reply_to` to a Chatwoot message ID in this conversation,\nor `in_reply_to_external_id` to its `source_id`.\n',
            examples: [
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
          })
          .exactOptional(),
        source_id: z
          .string()
          .meta({
            description:
              'External message ID, returned as `source_id`. Use it with\n`content_attributes.in_reply_to_external_id` to reference this message in a reply.\n',
            examples: ['external-message-123'],
          })
          .exactOptional(),
        sender_type: z
          .literal('AgentBot')
          .meta({
            description:
              'Use `AgentBot` with `sender_id` to send an outgoing message as that bot.\n',
            examples: ['AgentBot'],
          })
          .exactOptional(),
        sender_id: z
          .int()
          .meta({ description: 'Agent bot ID when `sender_type` is `AgentBot`.', examples: [1] })
          .exactOptional(),
        echo_id: z
          .string()
          .meta({
            description:
              'Client-generated ID returned in the response and real-time event to match an optimistic message.\n',
            examples: ['client-message-123'],
          })
          .exactOptional(),
        campaign_id: z
          .int()
          .meta({ description: 'The campaign id to which the message belongs', examples: [1] })
          .exactOptional(),
        template_params: z
          .object({
            name: z
              .string()
              .meta({
                description:
                  'Name of the WhatsApp template (must be approved in WhatsApp Business Manager)',
                examples: ['purchase_receipt'],
              }),
            category: z
              .enum([
                'UTILITY',
                'MARKETING',
                'SHIPPING_UPDATE',
                'TICKET_UPDATE',
                'ISSUE_RESOLUTION',
              ])
              .meta({ description: 'Category of the template', examples: ['UTILITY'] }),
            language: z
              .string()
              .meta({
                description: 'Language code of the template (BCP 47 format)',
                examples: ['en_US'],
              }),
            content_mode: z
              .enum(['raw_template', 'rendered'])
              .default('rendered')
              .meta({
                description:
                  'Format of the top-level `content` field. Existing clients may send rendered\ncontent or omit this field. Set this to `raw_template` only when `content`\ncontains the original template body placeholders.\n',
              })
              .exactOptional(),
            processed_params: z
              .object({
                body: z
                  .record(z.string(), z.string())
                  .meta({
                    description: 'Body component parameters with variable placeholders',
                    examples: [{ '1': 'Visa', '2': 'Nike', '3': 'Bill' }],
                  })
                  .exactOptional(),
                header: z
                  .object({
                    media_url: z
                      .url()
                      .meta({
                        description:
                          'Publicly accessible URL for IMAGE, VIDEO, or DOCUMENT headers',
                        examples: [
                          'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
                        ],
                      })
                      .exactOptional(),
                    media_type: z
                      .enum(['image', 'video', 'document'])
                      .meta({ description: 'Type of media for the header', examples: ['document'] })
                      .exactOptional(),
                  })
                  .meta({ description: 'Header component parameters for media templates' })
                  .exactOptional(),
                buttons: z
                  .array(
                    z.object({
                      type: z
                        .enum(['url', 'copy_code'])
                        .meta({ description: 'Type of button parameter' })
                        .exactOptional(),
                      parameter: z
                        .string()
                        .meta({
                          description: 'Dynamic parameter value for the button',
                          examples: ['SSFSDFSD'],
                        })
                        .exactOptional(),
                    }),
                  )
                  .meta({ description: 'Button component parameters for interactive templates' })
                  .exactOptional(),
              })
              .meta({ description: 'Processed template parameters organized by component type' }),
          })
          .meta({ description: 'WhatsApp template parameters for sending structured messages' })
          .exactOptional(),
      }),
    )
    .output(z.intersection(GenericIdSchema, MessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdConversationsConversationIdMessagesMessageId: t.procedure
    .input(z.object({ account_id: z.int(), conversation_id: z.int(), message_id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdConversationsConversationIdMessagesMessageId: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        conversation_id: z.int(),
        message_id: z.int(),
        status: z
          .enum(['sent', 'delivered', 'read', 'failed'])
          .meta({ description: 'The new status of the message' }),
        external_error: z
          .string()
          .meta({ description: 'Error description, stored only when status is failed' })
          .exactOptional(),
      }),
    )
    .output(z.intersection(GenericIdSchema, MessageSchema))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdIntegrationsApps: t.procedure
    .input(z.object({ account_id: z.int() }))
    .output(
      z.object({
        payload: z
          .array(IntegrationsAppSchema)
          .meta({ description: 'Array of Integration apps' })
          .exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdIntegrationsHooks: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        app_id: z
          .int()
          .meta({
            description: 'The ID of app for which integration hook is being created',
            examples: [1],
          })
          .exactOptional(),
        inbox_id: z
          .int()
          .meta({ description: 'The inbox ID, if the hook is an inbox hook', examples: [1] })
          .exactOptional(),
        status: z
          .int()
          .meta({
            description: 'The status of the integration (0 for inactive, 1 for active)',
            examples: [1],
          })
          .exactOptional(),
        settings: z
          .object({})
          .meta({ description: 'The settings required by the integration', examples: [{}] })
          .exactOptional(),
      }),
    )
    .output(IntegrationsHookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdIntegrationsHooksHookId: t.procedure
    .input(z.object({ account_id: z.int(), hook_id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdIntegrationsHooksHookId: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        hook_id: z.int(),
        status: z
          .int()
          .meta({
            description: 'The status of the integration (0 for inactive, 1 for active)',
            examples: [1],
          })
          .exactOptional(),
        settings: z
          .object({})
          .meta({ description: 'The settings required by the integration', examples: [{}] })
          .exactOptional(),
      }),
    )
    .output(IntegrationsHookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1Profile: t.procedure.output(UserSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putApiV1Profile: t.procedure
    .input(
      z.object({
        profile: z.object({
          name: z.string().exactOptional(),
          email: z.string().exactOptional(),
          display_name: z.string().exactOptional(),
          message_signature: z.string().exactOptional(),
          phone_number: z.string().exactOptional(),
          current_password: z.string().exactOptional(),
          password: z.string().exactOptional(),
          password_confirmation: z.string().exactOptional(),
          ui_settings: z.object({}).exactOptional(),
        }),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdTeams: t.procedure
    .input(z.object({ account_id: z.int() }))
    .output(z.array(TeamSchema).meta({ description: 'Array of teams' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdTeams: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        name: z
          .string()
          .meta({ description: 'The name of the team', examples: ['Support Team'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The description of the team',
            examples: ['This is a team of support agents'],
          })
          .exactOptional(),
        allow_auto_assign: z
          .boolean()
          .meta({
            description:
              'If this setting is turned on, the system would automatically assign the conversation to an agent in the team while assigning the conversation to a team',
            examples: [true],
          })
          .exactOptional(),
        icon: z
          .string()
          .meta({ description: 'An emoji or icon shown next to the team', examples: ['🚀'] })
          .exactOptional(),
        icon_color: z
          .string()
          .meta({ description: 'The color used for the team icon', examples: ['#6C5CE7'] })
          .exactOptional(),
      }),
    )
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdTeamsTeamId: t.procedure
    .input(z.object({ account_id: z.int(), team_id: z.int() }))
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdTeamsTeamId: t.procedure
    .input(z.object({ account_id: z.int(), team_id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdTeamsTeamId: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        team_id: z.int(),
        name: z
          .string()
          .meta({ description: 'The name of the team', examples: ['Support Team'] })
          .exactOptional(),
        description: z
          .string()
          .meta({
            description: 'The description of the team',
            examples: ['This is a team of support agents'],
          })
          .exactOptional(),
        allow_auto_assign: z
          .boolean()
          .meta({
            description:
              'If this setting is turned on, the system would automatically assign the conversation to an agent in the team while assigning the conversation to a team',
            examples: [true],
          })
          .exactOptional(),
        icon: z
          .string()
          .meta({ description: 'An emoji or icon shown next to the team', examples: ['🚀'] })
          .exactOptional(),
        icon_color: z
          .string()
          .meta({ description: 'The color used for the team icon', examples: ['#6C5CE7'] })
          .exactOptional(),
      }),
    )
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdTeamsTeamIdTeamMembers: t.procedure
    .input(z.object({ account_id: z.int(), team_id: z.int() }))
    .output(z.array(AgentSchema).meta({ description: 'Array of all agents in the team' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdTeamsTeamIdTeamMembers: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        team_id: z.int(),
        user_ids: z
          .array(z.int())
          .meta({ description: 'IDs of users to be added to the team', examples: [[1]] }),
      }),
    )
    .output(z.array(AgentSchema).meta({ description: 'Array of all active agents' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdTeamsTeamIdTeamMembers: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        team_id: z.int(),
        user_ids: z
          .array(z.int())
          .meta({ description: 'IDs of users to be deleted from the team' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdTeamsTeamIdTeamMembers: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        team_id: z.int(),
        user_ids: z
          .array(z.int())
          .meta({ description: 'IDs of users to be added to the team', examples: [[1]] }),
      }),
    )
    .output(z.array(AgentSchema).meta({ description: 'Array of all agents in the team' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCustomFilters: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        filter_type: z.enum(['conversation', 'contact', 'report']).exactOptional(),
      }),
    )
    .output(z.array(CustomFilterSchema).meta({ description: 'Array of custom filters' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdCustomFilters: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        filter_type: z.enum(['conversation', 'contact', 'report']).exactOptional(),
        name: z
          .string()
          .meta({ description: 'The name of the custom filter', examples: ['My Custom Filter'] })
          .exactOptional(),
        type: z
          .enum(['conversation', 'contact', 'report'])
          .meta({
            description: 'The description about the custom filter',
            examples: ['conversation'],
          })
          .exactOptional(),
        query: z
          .object({})
          .meta({
            description: 'A query that needs to be saved as a custom filter',
            examples: [{}],
          })
          .exactOptional(),
      }),
    )
    .output(CustomFilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCustomFiltersCustomFilterId: t.procedure
    .input(z.object({ account_id: z.int(), custom_filter_id: z.int() }))
    .output(CustomFilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdCustomFiltersCustomFilterId: t.procedure
    .input(z.object({ account_id: z.int(), custom_filter_id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdCustomFiltersCustomFilterId: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        custom_filter_id: z.int(),
        name: z
          .string()
          .meta({ description: 'The name of the custom filter', examples: ['My Custom Filter'] })
          .exactOptional(),
        type: z
          .enum(['conversation', 'contact', 'report'])
          .meta({
            description: 'The description about the custom filter',
            examples: ['conversation'],
          })
          .exactOptional(),
        query: z
          .object({})
          .meta({
            description: 'A query that needs to be saved as a custom filter',
            examples: [{}],
          })
          .exactOptional(),
      }),
    )
    .output(CustomFilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdWebhooks: t.procedure
    .input(z.object({ account_id: z.int() }))
    .output(z.array(WebhookSchema).meta({ description: 'Array of webhook objects' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdWebhooks: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        url: z
          .string()
          .meta({
            description: 'The url where the events should be sent',
            examples: ['https://example.com/webhook'],
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the webhook' }).exactOptional(),
        subscriptions: z
          .array(
            z.enum([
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
          )
          .meta({
            description: 'The events you want to subscribe to.',
            examples: [['conversation_created', 'conversation_status_changed']],
          })
          .exactOptional(),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdWebhooksWebhookId: t.procedure
    .input(z.object({ account_id: z.int(), webhook_id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdWebhooksWebhookId: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        webhook_id: z.int(),
        url: z
          .string()
          .meta({
            description: 'The url where the events should be sent',
            examples: ['https://example.com/webhook'],
          })
          .exactOptional(),
        name: z.string().meta({ description: 'The name of the webhook' }).exactOptional(),
        subscriptions: z
          .array(
            z.enum([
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
          )
          .meta({
            description: 'The events you want to subscribe to.',
            examples: [['conversation_created', 'conversation_status_changed']],
          })
          .exactOptional(),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdReportingEvents: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        page: z.int().default(1).exactOptional(),
        since: z.string().exactOptional(),
        until: z.string().exactOptional(),
        inbox_id: z.number().exactOptional(),
        user_id: z.number().exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(ReportingEventsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReports: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        metric: z.enum([
          'conversations_count',
          'incoming_messages_count',
          'outgoing_messages_count',
          'avg_first_response_time',
          'avg_resolution_time',
          'resolutions_count',
        ]),
        type: z.enum(['account', 'agent', 'inbox', 'label', 'team']),
        id: z.string().exactOptional(),
        since: z.string().exactOptional(),
        until: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .array(
          z.object({ value: z.string().exactOptional(), timestamp: z.number().exactOptional() }),
        )
        .meta({ description: 'Array of date based conversation statistics' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReportsSummary: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        type: z.enum(['account', 'agent', 'inbox', 'label', 'team']),
        id: z.string().exactOptional(),
        since: z.string().exactOptional(),
        until: z.string().exactOptional(),
      }),
    )
    .output(AccountSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReportsConversations: t.procedure
    .input(z.object({ account_id: z.int(), type: z.literal('account') }))
    .output(
      z
        .object({
          open: z.number().exactOptional(),
          unattended: z.number().exactOptional(),
          unassigned: z.number().exactOptional(),
        })
        .meta({ description: 'Object of account conversation metrics' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReportsConversations: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        type: z.literal('agent'),
        user_id: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .array(AgentConversationMetricsSchema)
        .meta({ description: 'Array of agent based conversation metrics' }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdSummaryReportsChannel: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        since: z.string().exactOptional(),
        until: z.string().exactOptional(),
      }),
    )
    .output(ChannelSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdSummaryReportsInbox: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        since: z.string().exactOptional(),
        until: z.string().exactOptional(),
        business_hours: z.boolean().exactOptional(),
      }),
    )
    .output(InboxSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdSummaryReportsAgent: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        since: z.string().exactOptional(),
        until: z.string().exactOptional(),
        business_hours: z.boolean().exactOptional(),
      }),
    )
    .output(AgentSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdSummaryReportsTeam: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        since: z.string().exactOptional(),
        until: z.string().exactOptional(),
        business_hours: z.boolean().exactOptional(),
      }),
    )
    .output(TeamSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReportsFirstResponseTimeDistribution: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        since: z.string().exactOptional(),
        until: z.string().exactOptional(),
      }),
    )
    .output(FirstResponseTimeDistributionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReportsInboxLabelMatrix: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        since: z.string().exactOptional(),
        until: z.string().exactOptional(),
        inbox_ids: z.array(z.int()).exactOptional(),
        label_ids: z.array(z.int()).exactOptional(),
      }),
    )
    .output(InboxLabelMatrixSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReportsOutgoingMessagesCount: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        since: z.string().exactOptional(),
        until: z.string().exactOptional(),
        group_by: z.enum(['agent', 'team', 'inbox', 'label']),
      }),
    )
    .output(OutgoingMessagesCountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCampaigns: t.procedure
    .input(z.object({ account_id: z.int() }))
    .output(z.array(CampaignSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdCampaigns: t.procedure
    .input(
      z.object({
        account_id: z.int(),
        campaign: z
          .intersection(
            z.intersection(
              CampaignFieldsSchema,
              z
                .looseObject({})
                .refine((val) => ['title', 'inbox_id', 'message'].every((key) => key in val)),
            ),
            z.union([
              z
                .object({ trigger_rules: z.object({ url: z.url() }) })
                .meta({
                  description:
                    'For a Website inbox, supply URL trigger rules. An audience is not required.',
                }),
              z
                .looseObject({})
                .refine((val) => ['audience'].every((key) => key in val))
                .meta({
                  description:
                    'For an SMS or Twilio SMS inbox, supply at least one audience label.',
                }),
              z
                .looseObject({})
                .refine((val) => ['audience', 'template_params'].every((key) => key in val))
                .meta({
                  description:
                    'For a WhatsApp Cloud inbox with campaigns enabled, supply audience labels and template parameters.',
                }),
            ]),
          )
          .meta({
            description:
              'Choose the variant matching the inbox referenced by inbox_id. The channel type is stored on the inbox and cannot be inferred from this request by a schema validator. These variants describe the inputs needed for delivery; creation can accept incomplete inputs without guaranteeing that the campaign will send.',
          }),
      }),
    )
    .output(CampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCampaignsId: t.procedure
    .input(z.object({ account_id: z.int(), id: z.int() }))
    .output(CampaignSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdCampaignsId: t.procedure
    .input(z.object({ account_id: z.int(), id: z.int() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdCampaignsId: t.procedure
    .input(z.object({ account_id: z.int(), id: z.int(), campaign: CampaignFieldsSchema }))
    .output(CampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
