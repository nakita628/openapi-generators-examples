import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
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
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()) }))
    .output(AccountShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the account'),
            v.metadata({ examples: ['My Account'] }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.description('The locale of the account'),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        domain: v.optional(
          v.pipe(
            v.string(),
            v.description('The domain of the account'),
            v.metadata({ examples: ['example.com'] }),
          ),
        ),
        support_email: v.optional(
          v.pipe(
            v.string(),
            v.description('The support email of the account'),
            v.metadata({ examples: ['support@example.com'] }),
          ),
        ),
        auto_resolve_after: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.number(), v.integer(), v.minValue(10), v.maxValue(1439856))),
            v.description('Auto resolve conversations after specified minutes'),
            v.metadata({ examples: [1440] }),
          ),
        ),
        auto_resolve_message: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Message to send when auto resolving'),
            v.metadata({
              examples: ['This conversation has been automatically resolved due to inactivity'],
            }),
          ),
        ),
        auto_resolve_ignore_waiting: v.optional(
          v.pipe(
            v.nullable(v.boolean()),
            v.description('Whether to ignore waiting conversations for auto resolve'),
            v.metadata({ examples: [false] }),
          ),
        ),
        industry: v.optional(
          v.pipe(
            v.string(),
            v.description('Industry type'),
            v.metadata({ examples: ['Technology'] }),
          ),
        ),
        company_size: v.optional(
          v.pipe(v.string(), v.description('Company size'), v.metadata({ examples: ['50-100'] })),
        ),
        timezone: v.optional(
          v.pipe(v.string(), v.description('Account timezone'), v.metadata({ examples: ['UTC'] })),
        ),
      }),
    )
    .output(AccountDetailSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdAuditLogs: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        q: v.optional(v.string()),
        types: v.optional(v.array(v.pipe(v.string(), v.metadata({ examples: ['Inbox'] })))),
        since: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1755388800] })),
        ),
        until: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1755993599] })),
        ),
        sort: v.optional(v.picklist(['desc', 'asc']), 'desc'),
      }),
    )
    .output(
      v.partial(
        v.object({
          per_page: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of items per page'),
            v.metadata({ examples: [25] }),
          ),
          total_entries: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Total number of audit log entries'),
            v.metadata({ examples: [150] }),
          ),
          current_page: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Current page number'),
            v.metadata({ examples: [1] }),
          ),
          audit_logs: v.pipe(v.array(AuditLogSchema), v.description('Array of audit log entries')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdAgentBots: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.array(AgentBotSchema), v.description('Array of agent bots')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdAgentBots: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the agent bot'),
            v.metadata({ examples: ['My Agent Bot'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the agent bot'),
            v.metadata({ examples: ['This is a sample agent bot'] }),
          ),
        ),
        outgoing_url: v.optional(
          v.pipe(
            v.string(),
            v.description('The webhook URL for the bot'),
            v.metadata({ examples: ['https://example.com/webhook'] }),
          ),
        ),
        avatar: v.optional(
          v.pipe(
            v.file(),
            v.description('Send the form data with the avatar image binary or use the avatar_url'),
          ),
        ),
        avatar_url: v.optional(
          v.pipe(
            v.string(),
            v.description('The url to a jpeg, png file for the agent bot avatar'),
            v.metadata({ examples: ['https://example.com/avatar.png'] }),
          ),
        ),
        bot_type: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The type of the bot (0 for webhook)'),
            v.metadata({ examples: [0] }),
          ),
        ),
        bot_config: v.optional(
          v.pipe(
            v.object({}),
            v.description('The configuration for the bot'),
            v.metadata({ examples: [{}] }),
          ),
        ),
      }),
    )
    .output(AgentBotSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdAgentBotsId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(AgentBotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdAgentBotsId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdAgentBotsId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the agent bot'),
            v.metadata({ examples: ['My Agent Bot'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the agent bot'),
            v.metadata({ examples: ['This is a sample agent bot'] }),
          ),
        ),
        outgoing_url: v.optional(
          v.pipe(
            v.string(),
            v.description('The webhook URL for the bot'),
            v.metadata({ examples: ['https://example.com/webhook'] }),
          ),
        ),
        avatar: v.optional(
          v.pipe(
            v.file(),
            v.description('Send the form data with the avatar image binary or use the avatar_url'),
          ),
        ),
        avatar_url: v.optional(
          v.pipe(
            v.string(),
            v.description('The url to a jpeg, png file for the agent bot avatar'),
            v.metadata({ examples: ['https://example.com/avatar.png'] }),
          ),
        ),
        bot_type: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The type of the bot (0 for webhook)'),
            v.metadata({ examples: [0] }),
          ),
        ),
        bot_config: v.optional(
          v.pipe(
            v.object({}),
            v.description('The configuration for the bot'),
            v.metadata({ examples: [{}] }),
          ),
        ),
      }),
    )
    .output(AgentBotSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdAgents: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.array(AgentSchema), v.description('Array of all active agents')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdAgents: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        name: v.pipe(
          v.string(),
          v.description('Full Name of the agent'),
          v.metadata({ examples: ['John Doe'] }),
        ),
        email: v.pipe(
          v.string(),
          v.description('Email of the Agent'),
          v.metadata({ examples: ['john.doe@acme.inc'] }),
        ),
        role: v.pipe(
          v.picklist(['agent', 'administrator']),
          v.description('Whether its administrator or agent'),
          v.metadata({ examples: ['agent'] }),
        ),
        availability: v.optional(
          v.pipe(
            v.picklist(['online', 'busy', 'offline']),
            v.description('The configured availability of the agent.'),
            v.metadata({ examples: ['online'] }),
          ),
        ),
        auto_offline: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the agent is automatically marked offline when they are away.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(AgentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdAgentsId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdAgentsId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        role: v.pipe(
          v.picklist(['agent', 'administrator']),
          v.description('Whether its administrator or agent'),
          v.metadata({ examples: ['agent'] }),
        ),
        availability: v.optional(
          v.pipe(
            v.picklist(['online', 'busy', 'offline']),
            v.description('The configured availability of the agent.'),
            v.metadata({ examples: ['online'] }),
          ),
        ),
        auto_offline: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the agent is automatically marked offline when they are away.'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(AgentSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCannedResponses: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.array(CannedResponseSchema), v.description('Array of all canned responses')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdCannedResponses: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('Message content for canned response'),
            v.metadata({ examples: ['Hello, {{contact.name}}! Welcome to our service.'] }),
          ),
        ),
        short_code: v.optional(
          v.pipe(
            v.string(),
            v.description('Short Code for quick access of the canned response'),
            v.metadata({ examples: ['welcome'] }),
          ),
        ),
      }),
    )
    .output(CannedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdCannedResponsesId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdCannedResponsesId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('Message content for canned response'),
            v.metadata({ examples: ['Hello, {{contact.name}}! Welcome to our service.'] }),
          ),
        ),
        short_code: v.optional(
          v.pipe(
            v.string(),
            v.description('Short Code for quick access of the canned response'),
            v.metadata({ examples: ['welcome'] }),
          ),
        ),
      }),
    )
    .output(CannedResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCustomAttributeDefinitions: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        attribute_model: v.picklist(['0', '1']),
      }),
    )
    .output(v.pipe(v.array(CustomAttributeSchema), v.description('Array of all custom attributes')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdCustomAttributeDefinitions: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        attribute_display_name: v.optional(
          v.pipe(
            v.string(),
            v.description('Attribute display name'),
            v.metadata({ examples: ['Custom Attribute'] }),
          ),
        ),
        attribute_display_type: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Attribute display type (text- 0, number- 1, currency- 2, percent- 3, link- 4, date- 5, list- 6, checkbox- 7)',
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        attribute_description: v.optional(
          v.pipe(
            v.string(),
            v.description('Attribute description'),
            v.metadata({ examples: ['This is a custom attribute'] }),
          ),
        ),
        attribute_key: v.optional(
          v.pipe(
            v.string(),
            v.description('Attribute unique key value'),
            v.metadata({ examples: ['custom_attribute'] }),
          ),
        ),
        attribute_values: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Attribute values'),
            v.metadata({ examples: [['value1', 'value2']] }),
          ),
        ),
        attribute_model: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Attribute type(conversation_attribute- 0, contact_attribute- 1)'),
            v.metadata({ examples: [0] }),
          ),
        ),
        regex_pattern: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Regex pattern (Only applicable for type- text). The regex pattern is used to validate the attribute value(s).',
            ),
            v.metadata({ examples: ['^[a-zA-Z0-9]+$'] }),
          ),
        ),
        regex_cue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Regex cue message (Only applicable for type- text). The cue message is shown when the regex pattern is not matched.',
            ),
            v.metadata({ examples: ['Please enter a valid value'] }),
          ),
        ),
      }),
    )
    .output(CustomAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCustomAttributeDefinitionsId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(CustomAttributeSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdCustomAttributeDefinitionsId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdCustomAttributeDefinitionsId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        attribute_display_name: v.optional(
          v.pipe(
            v.string(),
            v.description('Attribute display name'),
            v.metadata({ examples: ['Custom Attribute'] }),
          ),
        ),
        attribute_display_type: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Attribute display type (text- 0, number- 1, currency- 2, percent- 3, link- 4, date- 5, list- 6, checkbox- 7)',
            ),
            v.metadata({ examples: [0] }),
          ),
        ),
        attribute_description: v.optional(
          v.pipe(
            v.string(),
            v.description('Attribute description'),
            v.metadata({ examples: ['This is a custom attribute'] }),
          ),
        ),
        attribute_key: v.optional(
          v.pipe(
            v.string(),
            v.description('Attribute unique key value'),
            v.metadata({ examples: ['custom_attribute'] }),
          ),
        ),
        attribute_values: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('Attribute values'),
            v.metadata({ examples: [['value1', 'value2']] }),
          ),
        ),
        attribute_model: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Attribute type(conversation_attribute- 0, contact_attribute- 1)'),
            v.metadata({ examples: [0] }),
          ),
        ),
        regex_pattern: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Regex pattern (Only applicable for type- text). The regex pattern is used to validate the attribute value(s).',
            ),
            v.metadata({ examples: ['^[a-zA-Z0-9]+$'] }),
          ),
        ),
        regex_cue: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Regex cue message (Only applicable for type- text). The cue message is shown when the regex pattern is not matched.',
            ),
            v.metadata({ examples: ['Please enter a valid value'] }),
          ),
        ),
      }),
    )
    .output(CustomAttributeSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdContacts: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        sort: v.optional(
          v.picklist([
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
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
      }),
    )
    .output(ContactsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdContacts: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        inbox_id: v.pipe(
          v.number(),
          v.description('ID of the inbox to which the contact belongs'),
          v.metadata({ examples: [1] }),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('name of the contact'),
            v.metadata({ examples: ['Alice'] }),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('email of the contact'),
            v.metadata({ examples: ['alice@acme.inc'] }),
          ),
        ),
        blocked: v.optional(
          v.pipe(
            v.boolean(),
            v.description('whether the contact is blocked or not'),
            v.metadata({ examples: [false] }),
          ),
        ),
        phone_number: v.optional(
          v.pipe(
            v.string(),
            v.description('phone number of the contact'),
            v.metadata({ examples: ['+123456789'] }),
          ),
        ),
        avatar: v.optional(
          v.pipe(
            v.file(),
            v.description('Send the form data with the avatar image binary or use the avatar_url'),
          ),
        ),
        avatar_url: v.optional(
          v.pipe(
            v.string(),
            v.description('The url to a jpeg, png file for the contact avatar'),
            v.metadata({ examples: ['https://example.com/avatar.png'] }),
          ),
        ),
        identifier: v.optional(
          v.pipe(
            v.string(),
            v.description('A unique identifier for the contact in external system'),
            v.metadata({ examples: ['1234567890'] }),
          ),
        ),
        additional_attributes: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'An object where you can store additional attributes for contact. example {"type":"customer", "age":30}',
            ),
            v.metadata({ examples: [{ type: 'customer', age: 30 }] }),
          ),
        ),
        custom_attributes: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'An object where you can store custom attributes for contact. example {"type":"customer", "age":30}, this should have a valid custom attribute definition.',
            ),
            v.metadata({ examples: [{}] }),
          ),
        ),
      }),
    )
    .output(ExtendedContactSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdContactsId: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()), id: v.number() }))
    .output(ContactShowResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putApiV1AccountsAccountIdContactsId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        id: v.number(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('name of the contact'),
            v.metadata({ examples: ['Alice'] }),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('email of the contact'),
            v.metadata({ examples: ['alice@acme.inc'] }),
          ),
        ),
        blocked: v.optional(
          v.pipe(
            v.boolean(),
            v.description('whether the contact is blocked or not'),
            v.metadata({ examples: [false] }),
          ),
        ),
        phone_number: v.optional(
          v.pipe(
            v.string(),
            v.description('phone number of the contact'),
            v.metadata({ examples: ['+123456789'] }),
          ),
        ),
        avatar: v.optional(
          v.pipe(
            v.file(),
            v.description('Send the form data with the avatar image binary or use the avatar_url'),
          ),
        ),
        avatar_url: v.optional(
          v.pipe(
            v.string(),
            v.description('The url to a jpeg, png file for the contact avatar'),
            v.metadata({ examples: ['https://example.com/avatar.png'] }),
          ),
        ),
        identifier: v.optional(
          v.pipe(
            v.string(),
            v.description('A unique identifier for the contact in external system'),
            v.metadata({ examples: ['1234567890'] }),
          ),
        ),
        additional_attributes: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'An object where you can store additional attributes for contact. example {"type":"customer", "age":30}',
            ),
            v.metadata({ examples: [{ type: 'customer', age: 30 }] }),
          ),
        ),
        custom_attributes: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'An object where you can store custom attributes for contact. example {"type":"customer", "age":30}, this should have a valid custom attribute definition.',
            ),
            v.metadata({ examples: [{}] }),
          ),
        ),
      }),
    )
    .output(ContactBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdContactsId: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()), id: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdContactsIdConversations: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()), id: v.number() }))
    .output(ContactConversationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdContactsIdLabels: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()), id: v.number() }))
    .output(ContactLabelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdContactsIdLabels: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        id: v.number(),
        labels: v.pipe(
          v.array(v.string()),
          v.description('Array of labels (comma-separated strings)'),
          v.metadata({ examples: [['support', 'billing']] }),
        ),
      }),
    )
    .output(ContactLabelsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdContactsSearch: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        q: v.optional(v.string()),
        sort: v.optional(
          v.picklist([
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
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
      }),
    )
    .output(ContactsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdContactsFilter: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        page: v.optional(v.number()),
        payload: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  attribute_key: v.pipe(v.string(), v.description('filter attribute name')),
                  filter_operator: v.pipe(
                    v.picklist(['equal_to', 'not_equal_to', 'contains', 'does_not_contain']),
                    v.description('filter operator name'),
                  ),
                  values: v.pipe(
                    v.array(v.string()),
                    v.description('array of the attribute values to filter'),
                  ),
                  timezone: v.pipe(
                    v.string(),
                    v.description(
                      'IANA timezone for created_at and last_activity_at date comparisons, including days_before. Omit to retain UTC behavior. Date-only custom attributes are not converted.',
                    ),
                    v.metadata({ examples: ['America/Sao_Paulo'] }),
                  ),
                  query_operator: v.pipe(
                    v.picklist(['AND', 'OR']),
                    v.description('query operator name'),
                  ),
                }),
              ),
            ),
            v.metadata({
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
            }),
          ),
        ),
      }),
    )
    .output(ContactsListResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdContactsIdContactInboxes: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        id: v.number(),
        inbox_id: v.pipe(
          v.number(),
          v.description('The ID of the inbox'),
          v.metadata({ examples: [1] }),
        ),
        source_id: v.optional(v.pipe(v.string(), v.description('Contact Inbox Source Id'))),
      }),
    )
    .output(ContactInboxesSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdContactsIdContactableInboxes: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()), id: v.number() }))
    .output(ContactableInboxesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdDataExports: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        column_names: v.pipe(
          v.optional(v.array(v.string()), ['id', 'name', 'email', 'phone_number', 'labels']),
          v.description(
            'Contact column names to export. Omitted or empty uses the default columns.',
          ),
        ),
        payload: v.optional(
          v.pipe(
            v.array(
              v.strictObject({
                attribute_key: v.string(),
                attribute_model: v.optional(v.nullable(v.string())),
                filter_operator: v.string(),
                query_operator: v.optional(v.nullable(v.string())),
                custom_attribute_type: v.optional(v.nullable(v.string())),
                values: v.pipe(
                  v.array(v.union([v.string(), v.number(), v.boolean()])),
                  v.description(
                    'Values must match the selected attribute and operator; text attributes require strings.',
                  ),
                ),
                timezone: v.optional(
                  v.pipe(
                    v.string(),
                    v.description('IANA timezone for date filters. Omit to use UTC.'),
                  ),
                ),
              }),
            ),
            v.description(
              'Contact filters, using the same format as POST /contacts/filter. A non-empty payload takes precedence over label.',
            ),
          ),
        ),
        label: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'An existing account label to select contacts when payload is absent or empty. Empty selects all resolved contacts.',
            ),
          ),
        ),
        scope_name: v.optional(
          v.pipe(
            v.string(),
            v.description('Display name for the selection. Does not filter contacts.'),
          ),
        ),
      }),
    )
    .output(
      v.object({
        id: v.pipe(v.number(), v.integer()),
        name: v.pipe(v.string(), v.metadata({ examples: ['Contacts - 2026-11-09'] })),
        data_type: v.literal('contacts'),
        status: v.picklist(['pending', 'processing', 'completed', 'failed']),
        export_options: v.pipe(
          v.object({}),
          v.description(
            'Validated body options with default columns filled in and duplicate columns removed.',
          ),
        ),
        processed_records: v.pipe(v.number(), v.integer()),
        total_records: v.optional(v.nullable(v.pipe(v.number(), v.integer()))),
        error_message: v.optional(v.nullable(v.string())),
        initiated_by: v.optional(
          v.nullable(
            v.partial(
              v.object({
                id: v.pipe(v.number(), v.integer()),
                name: v.string(),
                email: v.string(),
              }),
            ),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        started_at: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        completed_at: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        artifacts_expired_at: v.optional(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
          ),
        ),
        stalled: v.optional(v.boolean()),
        downloadable: v.boolean(),
        can_rerun: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdActionsContactMerge: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        base_contact_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the contact that will remain after the merge and receive all data'),
          v.metadata({ examples: [1] }),
        ),
        mergee_contact_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('ID of the contact that will be merged into the base contact and deleted'),
          v.metadata({ examples: [2] }),
        ),
      }),
    )
    .output(ContactBaseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdAutomationRules: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
      }),
    )
    .output(AutomationRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdAutomationRules: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Rule name'),
            v.metadata({ examples: ['Add label on message create event'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description about the automation and actions'),
            v.metadata({
              examples: [
                'Add label support and sales on message create event if incoming message content contains text help',
              ],
            }),
          ),
        ),
        event_name: v.optional(
          v.pipe(
            v.picklist([
              'conversation_created',
              'conversation_updated',
              'conversation_resolved',
              'message_created',
            ]),
            v.description('The event when you want to execute the automation actions'),
            v.metadata({ examples: ['message_created'] }),
          ),
        ),
        active: v.optional(v.pipe(v.boolean(), v.description('Enable/disable automation rule'))),
        actions: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.object({}),
                v.metadata({
                  examples: [{ action_name: 'add_label', action_params: ['support'] }],
                }),
              ),
            ),
            v.description(
              'Array of actions which you want to perform when condition matches, e.g add label support if message contains content help.',
            ),
          ),
        ),
        conditions: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.object({}),
                v.metadata({
                  examples: [
                    {
                      attribute_key: 'content',
                      filter_operator: 'contains',
                      query_operator: 'OR',
                      values: ['help'],
                    },
                  ],
                }),
              ),
            ),
            v.description(
              'Array of conditions on which conversation filter would work, e.g message content contains text help.',
            ),
          ),
        ),
      }),
    )
    .output(AutomationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdAutomationRulesId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(AutomationRuleSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdAutomationRulesId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdAutomationRulesId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Rule name'),
            v.metadata({ examples: ['Add label on message create event'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description about the automation and actions'),
            v.metadata({
              examples: [
                'Add label support and sales on message create event if incoming message content contains text help',
              ],
            }),
          ),
        ),
        event_name: v.optional(
          v.pipe(
            v.picklist([
              'conversation_created',
              'conversation_updated',
              'conversation_resolved',
              'message_created',
            ]),
            v.description('The event when you want to execute the automation actions'),
            v.metadata({ examples: ['message_created'] }),
          ),
        ),
        active: v.optional(v.pipe(v.boolean(), v.description('Enable/disable automation rule'))),
        actions: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.object({}),
                v.metadata({
                  examples: [{ action_name: 'add_label', action_params: ['support'] }],
                }),
              ),
            ),
            v.description(
              'Array of actions which you want to perform when condition matches, e.g add label support if message contains content help.',
            ),
          ),
        ),
        conditions: v.optional(
          v.pipe(
            v.array(
              v.pipe(
                v.object({}),
                v.metadata({
                  examples: [
                    {
                      attribute_key: 'content',
                      filter_operator: 'contains',
                      query_operator: 'OR',
                      values: ['help'],
                    },
                  ],
                }),
              ),
            ),
            v.description(
              'Array of conditions on which conversation filter would work, e.g message content contains text help.',
            ),
          ),
        ),
      }),
    )
    .output(AutomationRuleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdPortals: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()) }))
    .output(PortalSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdPortals: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        color: v.optional(
          v.pipe(
            v.string(),
            v.description('Header color for help-center in hex format'),
            v.metadata({ examples: ['#FFFFFF'] }),
          ),
        ),
        custom_domain: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom domain to display help center.'),
            v.metadata({ examples: ['chatwoot.help'] }),
          ),
        ),
        header_text: v.optional(
          v.pipe(
            v.string(),
            v.description('Help center header'),
            v.metadata({ examples: ['Handbook'] }),
          ),
        ),
        homepage_link: v.optional(
          v.pipe(
            v.string(),
            v.description('link to main dashboard'),
            v.metadata({ examples: ['https://www.chatwoot.com/'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name for the portal'),
            v.metadata({ examples: ['Handbook'] }),
          ),
        ),
        page_title: v.optional(
          v.pipe(
            v.string(),
            v.description('Page title for the portal'),
            v.metadata({ examples: ['Handbook'] }),
          ),
        ),
        slug: v.optional(
          v.pipe(
            v.string(),
            v.description('Slug for the portal to display in link'),
            v.metadata({ examples: ['handbook'] }),
          ),
        ),
        archived: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Status to check if portal is live'),
            v.metadata({ examples: [false] }),
          ),
        ),
        config: v.optional(
          v.pipe(
            v.object({}),
            v.description('Configuration about supporting locales'),
            v.metadata({ examples: [{ allowed_locales: ['en', 'es'], default_locale: 'en' }] }),
          ),
        ),
      }),
    )
    .output(PortalSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdPortalsPortalSlug: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()), portal_slug: v.string() }))
    .output(PortalItemSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdPortalsPortalSlug: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        portal_slug: v.string(),
        color: v.optional(
          v.pipe(
            v.string(),
            v.description('Header color for help-center in hex format'),
            v.metadata({ examples: ['#FFFFFF'] }),
          ),
        ),
        custom_domain: v.optional(
          v.pipe(
            v.string(),
            v.description('Custom domain to display help center.'),
            v.metadata({ examples: ['chatwoot.help'] }),
          ),
        ),
        header_text: v.optional(
          v.pipe(
            v.string(),
            v.description('Help center header'),
            v.metadata({ examples: ['Handbook'] }),
          ),
        ),
        homepage_link: v.optional(
          v.pipe(
            v.string(),
            v.description('link to main dashboard'),
            v.metadata({ examples: ['https://www.chatwoot.com/'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name for the portal'),
            v.metadata({ examples: ['Handbook'] }),
          ),
        ),
        page_title: v.optional(
          v.pipe(
            v.string(),
            v.description('Page title for the portal'),
            v.metadata({ examples: ['Handbook'] }),
          ),
        ),
        slug: v.optional(
          v.pipe(
            v.string(),
            v.description('Slug for the portal to display in link'),
            v.metadata({ examples: ['handbook'] }),
          ),
        ),
        archived: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Status to check if portal is live'),
            v.metadata({ examples: [false] }),
          ),
        ),
        config: v.optional(
          v.pipe(
            v.object({}),
            v.description('Configuration about supporting locales'),
            v.metadata({ examples: [{ allowed_locales: ['en', 'es'], default_locale: 'en' }] }),
          ),
        ),
      }),
    )
    .output(PortalSingleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdPortalsPortalSlugCategories: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        portal_slug: v.string(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the category'),
            v.metadata({ examples: ['Category Name'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A description for the category'),
            v.metadata({ examples: ['Category description'] }),
          ),
        ),
        position: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Category position in the portal list to sort'),
            v.metadata({ examples: [1] }),
          ),
        ),
        slug: v.optional(
          v.pipe(
            v.string(),
            v.description('The category slug used in the URL'),
            v.metadata({ examples: ['category-name'] }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.description('The locale of the category'),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        icon: v.optional(
          v.pipe(
            v.string(),
            v.description('The icon of the category as a string (emoji)'),
            v.metadata({ examples: ['📚'] }),
          ),
        ),
        parent_category_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'To define parent category, e.g product documentation has multiple level features in sales category or in engineering category.',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        associated_category_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'To associate similar categories to each other, e.g same category of product documentation in different languages',
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
      }),
    )
    .output(CategorySchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdPortalsPortalSlugArticles: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        portal_slug: v.string(),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('The title of the article'),
            v.metadata({ examples: ['Article Title'] }),
          ),
        ),
        slug: v.optional(
          v.pipe(
            v.string(),
            v.description('The slug of the article'),
            v.metadata({ examples: ['article-title'] }),
          ),
        ),
        position: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('article position in category'),
            v.metadata({ examples: [1] }),
          ),
        ),
        content: v.optional(
          v.pipe(
            v.string(),
            v.description('The text content.'),
            v.metadata({ examples: ['This is the content of the article'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the article'),
            v.metadata({ examples: ['This is the description of the article'] }),
          ),
        ),
        category_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The category id of the article'),
            v.metadata({ examples: [1] }),
          ),
        ),
        author_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The author agent id of the article'),
            v.metadata({ examples: [1] }),
          ),
        ),
        associated_article_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'To associate similar articles to each other, e.g to provide the link for the reference.',
            ),
            v.metadata({ examples: [2] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'The status of the article. 0 for draft, 1 for published, 2 for archived',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        locale: v.optional(
          v.pipe(
            v.string(),
            v.description('The locale of the article'),
            v.metadata({ examples: ['en'] }),
          ),
        ),
        meta: v.optional(
          v.pipe(
            v.object({}),
            v.description('Use for search'),
            v.metadata({
              examples: [
                {
                  tags: ['article_name'],
                  title: 'article title',
                  description: 'article description',
                },
              ],
            }),
          ),
        ),
      }),
    )
    .output(ArticleSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdConversationsMeta: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        status: v.optional(v.picklist(['all', 'open', 'resolved', 'pending', 'snoozed']), 'open'),
        q: v.optional(v.string()),
        inbox_id: v.optional(v.pipe(v.number(), v.integer())),
        team_id: v.optional(v.pipe(v.number(), v.integer())),
        labels: v.optional(v.array(v.string())),
      }),
    )
    .output(
      v.partial(
        v.object({
          meta: v.partial(
            v.object({
              mine_count: v.number(),
              unassigned_count: v.number(),
              assigned_count: v.number(),
              all_count: v.number(),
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
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        assignee_type: v.optional(v.picklist(['me', 'unassigned', 'all', 'assigned']), 'all'),
        status: v.optional(v.picklist(['all', 'open', 'resolved', 'pending', 'snoozed']), 'open'),
        sort_by: v.optional(
          v.picklist([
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
          ]),
          'last_activity_at_desc',
        ),
        q: v.optional(v.string()),
        inbox_id: v.optional(v.pipe(v.number(), v.integer())),
        team_id: v.optional(v.pipe(v.number(), v.integer())),
        labels: v.optional(v.array(v.string())),
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
      }),
    )
    .output(ConversationListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversations: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        source_id: v.pipe(
          v.string(),
          v.description('Conversation source id'),
          v.metadata({ examples: ['1234567890'] }),
        ),
        inbox_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Id of inbox in which the conversation is created <br/> Allowed Inbox Types: Website, Phone, Api, Email',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
        contact_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Contact Id for which conversation is created'),
            v.metadata({ examples: [1] }),
          ),
        ),
        additional_attributes: v.optional(
          v.pipe(
            v.object({}),
            v.description('Lets you specify attributes like browser information'),
            v.metadata({
              examples: [
                {
                  browser: 'Chrome',
                  browser_version: '89.0.4389.82',
                  os: 'Windows',
                  os_version: '10',
                },
              ],
            }),
          ),
        ),
        custom_attributes: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'The object to save custom attributes for conversation, accepts custom attributes key and value',
            ),
            v.metadata({
              examples: [{ attribute_key: 'attribute_value', priority_conversation_number: 3 }],
            }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.picklist(['open', 'resolved', 'pending']),
            v.description("Specify the conversation whether it's pending, open, closed"),
            v.metadata({ examples: ['open'] }),
          ),
        ),
        assignee_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Agent Id for assigning a conversation to an agent'),
            v.metadata({ examples: [1] }),
          ),
        ),
        team_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Team Id for assigning a conversation to a team\\'),
            v.metadata({ examples: [1] }),
          ),
        ),
        snoozed_until: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.description('Snoozed until date time'),
            v.metadata({ examples: ['2030-07-21T17:32:28Z'] }),
          ),
        ),
        message: v.optional(
          v.pipe(
            v.object({
              content: v.pipe(
                v.string(),
                v.description('The content of the message'),
                v.metadata({ examples: ['Hello, how can I help you?'] }),
              ),
              template_params: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      name: v.pipe(
                        v.string(),
                        v.description('Name of the template'),
                        v.metadata({ examples: ['sample_issue_resolution'] }),
                      ),
                      category: v.pipe(
                        v.string(),
                        v.description('Category of the template'),
                        v.metadata({ examples: ['UTILITY'] }),
                      ),
                      language: v.pipe(
                        v.string(),
                        v.description('Language of the template'),
                        v.metadata({ examples: ['en_US'] }),
                      ),
                      processed_params: v.pipe(
                        v.object({}),
                        v.description(
                          'The processed param values for template variables in template',
                        ),
                        v.metadata({ examples: [{ '1': 'Chatwoot' }] }),
                      ),
                    }),
                  ),
                  v.description('The template params for the message in case of whatsapp Channel'),
                ),
              ),
            }),
            v.description('The initial message to be sent to the conversation'),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          id: v.pipe(v.number(), v.description('ID of the conversation')),
          account_id: v.pipe(v.number(), v.description('Account Id')),
          inbox_id: v.pipe(v.number(), v.description('ID of the inbox')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsFilter: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        page: v.optional(v.number()),
        sort_by: v.optional(
          v.picklist([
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
          ]),
          'last_activity_at_desc',
        ),
        payload: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  attribute_key: v.pipe(v.string(), v.description('filter attribute name')),
                  filter_operator: v.pipe(
                    v.picklist(['equal_to', 'not_equal_to', 'contains', 'does_not_contain']),
                    v.description('filter operator name'),
                  ),
                  values: v.pipe(
                    v.array(v.string()),
                    v.description('array of the attribute values to filter'),
                  ),
                  timezone: v.pipe(
                    v.string(),
                    v.description(
                      'IANA timezone for created_at and last_activity_at date comparisons, including days_before. Omit to retain UTC behavior. Date-only custom attributes are not converted.',
                    ),
                    v.metadata({ examples: ['America/Sao_Paulo'] }),
                  ),
                  query_operator: v.pipe(
                    v.picklist(['AND', 'OR']),
                    v.description('query operator name'),
                  ),
                }),
              ),
            ),
            v.metadata({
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
            }),
          ),
        ),
      }),
    )
    .output(ConversationListSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdConversationsConversationId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        conversation_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ConversationShowSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdConversationsConversationId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        conversation_id: v.pipe(v.number(), v.integer()),
        priority: v.optional(
          v.pipe(
            v.nullable(v.picklist(['urgent', 'high', 'medium', 'low'])),
            v.description('The priority of the conversation. Set to null to clear the priority.'),
            v.metadata({ examples: ['high'] }),
          ),
        ),
        sla_policy_id: v.optional(
          v.pipe(
            v.number(),
            v.description('The ID of the SLA policy (Available only in Enterprise edition)'),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(ConversationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdToggleStatus: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        conversation_id: v.pipe(v.number(), v.integer()),
        status: v.pipe(
          v.picklist(['open', 'resolved', 'pending', 'snoozed']),
          v.description('The status of the conversation'),
          v.metadata({ examples: ['open'] }),
        ),
        snoozed_until: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'When status is `snoozed`, schedule the reopen time as a Unix timestamp in seconds. If not provided, the conversation is snoozed until the next customer reply. The conversation always reopens when the customer replies.',
            ),
            v.metadata({ examples: [1757506877] }),
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          meta: v.object({}),
          payload: v.partial(
            v.object({
              success: v.boolean(),
              current_status: v.picklist(['open', 'resolved', 'pending', 'snoozed']),
              conversation_id: v.number(),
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
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        conversation_id: v.pipe(v.number(), v.integer()),
        priority: v.optional(
          v.pipe(
            v.nullable(v.picklist(['urgent', 'high', 'medium', 'low'])),
            v.description(
              'The priority of the conversation. Omit or set to null to clear the priority.',
            ),
            v.metadata({ examples: ['high'] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdToggleTypingStatus: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        conversation_id: v.pipe(v.number(), v.integer()),
        typing_status: v.pipe(
          v.picklist(['on', 'off']),
          v.description('Typing status to set.'),
          v.metadata({ examples: ['on'] }),
        ),
        is_private: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the typing event is for private notes.'),
            v.metadata({ examples: [false] }),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdUpdateLastSeen: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        conversation_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ConversationShowSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdCustomAttributes: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        conversation_id: v.pipe(v.number(), v.integer()),
        custom_attributes: v.pipe(
          v.object({}),
          v.description('The custom attributes to be set for the conversation'),
          v.metadata({ examples: [{ order_id: '12345', previous_conversation: '67890' }] }),
        ),
        merge: v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'When true, only the keys sent in `custom_attributes` are updated and the remaining keys are kept intact. When false (default), the whole custom attributes hash is replaced. Use the destroy_custom_attributes endpoint to remove keys.',
          ),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          custom_attributes: v.pipe(
            v.object({}),
            v.description('The custom attributes of the conversation'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdDestroyCustomAttributes: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        conversation_id: v.pipe(v.number(), v.integer()),
        custom_attributes: v.pipe(
          v.array(v.string()),
          v.description('The list of custom attribute keys to remove from the conversation'),
          v.metadata({ examples: [['order_id', 'previous_conversation']] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          custom_attributes: v.pipe(
            v.object({}),
            v.description('The remaining custom attributes of the conversation'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdAssignments: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        conversation_id: v.pipe(v.number(), v.integer()),
        assignee_id: v.optional(
          v.pipe(
            v.number(),
            v.description('Id of the assignee user'),
            v.metadata({ examples: [1] }),
          ),
        ),
        team_id: v.optional(
          v.pipe(
            v.number(),
            v.description(
              'Id of the team. If the assignee_id is present, this param would be ignored',
            ),
            v.metadata({ examples: [1] }),
          ),
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdConversationsConversationIdLabels: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        conversation_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(ConversationLabelsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdLabels: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        conversation_id: v.pipe(v.number(), v.integer()),
        labels: v.pipe(
          v.array(v.string()),
          v.description('Array of labels (comma-separated strings)'),
          v.metadata({ examples: [['support', 'billing']] }),
        ),
      }),
    )
    .output(ConversationLabelsSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdConversationsConversationIdReportingEvents: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        conversation_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(
      v.pipe(
        v.array(ReportingEventSchema),
        v.description('Array of reporting events for the conversation'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdBrandedEmailLayout: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()) }))
    .output(BrandedEmailLayoutSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdBrandedEmailLayout: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        branded_email_layout: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(262144))),
            v.description(
              'Account-scoped Liquid HTML layout for branded email replies. Maximum length is 262,144 characters. Blank or null removes the account override.',
            ),
            v.metadata({ examples: ['<html><body>{{ content_for_layout }}</body></html>'] }),
          ),
        ),
      }),
    )
    .output(BrandedEmailLayoutSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdInboxes: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()) }))
    .output(
      v.partial(
        v.object({ payload: v.pipe(v.array(InboxSchema), v.description('Array of inboxes')) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdInboxes: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the inbox.'),
            v.metadata({ examples: ['Support'] }),
          ),
        ),
        avatar: v.optional(v.pipe(v.file(), v.description('Image file for avatar.'))),
        greeting_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable greeting message.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        greeting_message: v.optional(
          v.pipe(
            v.string(),
            v.description('Greeting message to send when greeting messages are enabled.'),
            v.metadata({ examples: ['Hello, how can I help you?'] }),
          ),
        ),
        enable_email_collect: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable email collection.\n\nAvailable for: `Website`\n'),
            v.metadata({ examples: [true] }),
          ),
        ),
        csat_survey_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable CSAT survey.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        csat_config: v.optional(
          v.pipe(
            v.object({
              response_window_days: v.pipe(
                v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 14),
                v.description(
                  'Number of elapsed days after the survey is sent during which responses and changes are accepted. Applies to outstanding surveys too.',
                ),
                v.metadata({ examples: [1] }),
              ),
              display_type: v.optional(
                v.pipe(
                  v.picklist(['emoji', 'star']),
                  v.description('Display style for the CSAT survey.'),
                  v.metadata({ examples: ['emoji'] }),
                ),
              ),
              message: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Message shown with the CSAT survey.'),
                  v.metadata({ examples: ['Please rate your conversation'] }),
                ),
              ),
              button_text: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Text shown on the CSAT survey button.'),
                  v.metadata({ examples: ['Please rate us'] }),
                ),
              ),
              language: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Language code for the CSAT survey.'),
                  v.metadata({ examples: ['en'] }),
                ),
              ),
              survey_rules: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      operator: v.pipe(v.string(), v.metadata({ examples: ['contains'] })),
                      values: v.pipe(v.array(v.string()), v.metadata({ examples: [['billing']] })),
                    }),
                  ),
                  v.description('Rules that decide when to show the CSAT survey.'),
                ),
              ),
            }),
            v.description('CSAT survey configuration.'),
          ),
        ),
        enable_auto_assignment: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable Auto Assignment.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        working_hours_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable working hours.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        out_of_office_message: v.optional(
          v.pipe(
            v.string(),
            v.description('Out of office message to send outside working hours.'),
            v.metadata({
              examples: [
                'We are currently out of office. Please leave a message and we will get back to you.',
              ],
            }),
          ),
        ),
        timezone: v.optional(
          v.pipe(
            v.string(),
            v.description('Timezone of the inbox.'),
            v.metadata({ examples: ['America/New_York'] }),
          ),
        ),
        allow_messages_after_resolved: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Allow messages after conversation is resolved.\n\nAvailable for: `Website`\n',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        lock_to_single_conversation: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Lock contact messages to a single active conversation.\n\nAvailable for: `API` `LINE` `Telegram` `WhatsApp` `SMS`\n',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        portal_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Id of the help center portal to attach to the inbox.'),
            v.metadata({ examples: [1] }),
          ),
        ),
        sender_name_type: v.optional(
          v.pipe(
            v.picklist(['friendly', 'professional']),
            v.description(
              'Sender name type for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
            ),
            v.metadata({ examples: ['friendly'] }),
          ),
        ),
        business_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Business name for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
            ),
            v.metadata({ examples: ['My Business'] }),
          ),
        ),
        channel: v.optional(
          v.union([
            v.intersect([
              InboxCreateWebWidgetChannelPayloadSchema,
              v.object({ type: v.literal('web_widget') }),
            ]),
            v.intersect([InboxCreateApiChannelPayloadSchema, v.object({ type: v.literal('api') })]),
            v.intersect([
              InboxCreateEmailChannelPayloadSchema,
              v.object({ type: v.literal('email') }),
            ]),
            v.intersect([
              InboxCreateLineChannelPayloadSchema,
              v.object({ type: v.literal('line') }),
            ]),
            v.intersect([
              InboxCreateTelegramChannelPayloadSchema,
              v.object({ type: v.literal('telegram') }),
            ]),
            v.intersect([
              InboxCreateWhatsappChannelPayloadSchema,
              v.object({ type: v.literal('whatsapp') }),
            ]),
            v.intersect([InboxCreateSmsChannelPayloadSchema, v.object({ type: v.literal('sms') })]),
          ]),
        ),
      }),
    )
    .output(InboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdInboxesId: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()), id: v.number() }))
    .output(InboxSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdInboxesId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        id: v.number(),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the inbox.'),
            v.metadata({ examples: ['Support'] }),
          ),
        ),
        avatar: v.optional(v.pipe(v.file(), v.description('Image file for avatar.'))),
        greeting_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable greeting message.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        greeting_message: v.optional(
          v.pipe(
            v.string(),
            v.description('Greeting message to send when greeting messages are enabled.'),
            v.metadata({ examples: ['Hello, how can I help you?'] }),
          ),
        ),
        enable_email_collect: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable email collection.\n\nAvailable for: `Website`\n'),
            v.metadata({ examples: [true] }),
          ),
        ),
        csat_survey_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable CSAT survey.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        csat_config: v.optional(
          v.pipe(
            v.object({
              response_window_days: v.pipe(
                v.optional(v.pipe(v.number(), v.integer(), v.minValue(1)), 14),
                v.description(
                  'Number of elapsed days after the survey is sent during which responses and changes are accepted. Applies to outstanding surveys too.',
                ),
                v.metadata({ examples: [1] }),
              ),
              display_type: v.optional(
                v.pipe(
                  v.picklist(['emoji', 'star']),
                  v.description('Display style for the CSAT survey.'),
                  v.metadata({ examples: ['emoji'] }),
                ),
              ),
              message: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Message shown with the CSAT survey.'),
                  v.metadata({ examples: ['Please rate your conversation'] }),
                ),
              ),
              button_text: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Text shown on the CSAT survey button.'),
                  v.metadata({ examples: ['Please rate us'] }),
                ),
              ),
              language: v.optional(
                v.pipe(
                  v.string(),
                  v.description('Language code for the CSAT survey.'),
                  v.metadata({ examples: ['en'] }),
                ),
              ),
              survey_rules: v.optional(
                v.pipe(
                  v.partial(
                    v.object({
                      operator: v.pipe(v.string(), v.metadata({ examples: ['contains'] })),
                      values: v.pipe(v.array(v.string()), v.metadata({ examples: [['billing']] })),
                    }),
                  ),
                  v.description('Rules that decide when to show the CSAT survey.'),
                ),
              ),
            }),
            v.description('CSAT survey configuration.'),
          ),
        ),
        enable_auto_assignment: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable Auto Assignment.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        working_hours_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Enable working hours.'),
            v.metadata({ examples: [true] }),
          ),
        ),
        out_of_office_message: v.optional(
          v.pipe(
            v.string(),
            v.description('Out of office message to send outside working hours.'),
            v.metadata({
              examples: [
                'We are currently out of office. Please leave a message and we will get back to you.',
              ],
            }),
          ),
        ),
        timezone: v.optional(
          v.pipe(
            v.string(),
            v.description('Timezone of the inbox.'),
            v.metadata({ examples: ['America/New_York'] }),
          ),
        ),
        allow_messages_after_resolved: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Allow messages after conversation is resolved.\n\nAvailable for: `Website`\n',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        lock_to_single_conversation: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'Lock contact messages to a single active conversation.\n\nAvailable for: `API` `LINE` `Telegram` `WhatsApp` `SMS`\n',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        portal_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Id of the help center portal to attach to the inbox.'),
            v.metadata({ examples: [1] }),
          ),
        ),
        sender_name_type: v.optional(
          v.pipe(
            v.picklist(['friendly', 'professional']),
            v.description(
              'Sender name type for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
            ),
            v.metadata({ examples: ['friendly'] }),
          ),
        ),
        business_name: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Business name for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
            ),
            v.metadata({ examples: ['My Business'] }),
          ),
        ),
        branded_email_layout: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.maxCodePoints(262144))),
            v.description(
              'Liquid HTML layout for outbound email replies. Must include `{{ content_for_layout }}` and be 262,144 characters or shorter.\n\nAvailable for: `Email`\n',
            ),
            v.metadata({ examples: ['<html><body>{{ content_for_layout }}</body></html>'] }),
          ),
        ),
        channel: v.optional(
          v.union([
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
    )
    .output(InboxSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdInboxesIdMessageTemplates: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        id: v.number(),
        name: v.optional(v.string()),
      }),
    )
    .output(
      v.partial(
        v.object({
          payload: v.pipe(
            v.array(v.any()),
            v.description('Native or Twilio WhatsApp message templates available for the inbox'),
          ),
          meta: v.partial(
            v.object({
              last_sync_attempt_at: v.pipe(
                v.nullable(
                  v.pipe(
                    v.string(),
                    v.regex(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ),
                ),
                v.description('Time when template synchronization was last attempted'),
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
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()), id: v.number() }))
    .output(AgentBotSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdInboxesIdSetAgentBot: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        id: v.number(),
        agent_bot: v.pipe(v.number(), v.description('Agent bot ID'), v.metadata({ examples: [1] })),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdInboxMembersInboxId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        inbox_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(
      v.partial(
        v.object({
          payload: v.pipe(v.array(AgentSchema), v.description('Array of all active agents')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdInboxMembers: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        inbox_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the inbox'),
          v.metadata({ examples: [1] }),
        ),
        user_ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('IDs of users to be added to the inbox'),
          v.metadata({ examples: [[1]] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          payload: v.pipe(v.array(AgentSchema), v.description('Array of all active agents')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdInboxMembers: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        inbox_id: v.pipe(v.string(), v.description('The ID of the inbox')),
        user_ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('IDs of users to be deleted from the inbox'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdInboxMembers: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        inbox_id: v.pipe(
          v.string(),
          v.description('The ID of the inbox'),
          v.metadata({ examples: [1] }),
        ),
        user_ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('IDs of users to be added to the inbox'),
          v.metadata({ examples: [[1]] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          payload: v.pipe(v.array(AgentSchema), v.description('Array of all active agents')),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdLabels: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()) }))
    .output(
      v.partial(
        v.object({ payload: v.pipe(v.array(LabelSchema), v.description('Array of labels')) }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdLabels: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('The label title'),
            v.metadata({ examples: ['support'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A short description for the label'),
            v.metadata({ examples: ['Conversations that need support follow-up'] }),
          ),
        ),
        color: v.optional(
          v.pipe(
            v.string(),
            v.description('Hex color code for the label'),
            v.metadata({ examples: ['#1f93ff'] }),
          ),
        ),
        show_on_sidebar: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the label should appear in the sidebar'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdLabelsId: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()), id: v.number() }))
    .output(LabelSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdLabelsId: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()), id: v.number() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdLabelsId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        id: v.number(),
        title: v.optional(
          v.pipe(
            v.string(),
            v.description('The label title'),
            v.metadata({ examples: ['support'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('A short description for the label'),
            v.metadata({ examples: ['Conversations that need support follow-up'] }),
          ),
        ),
        color: v.optional(
          v.pipe(
            v.string(),
            v.description('Hex color code for the label'),
            v.metadata({ examples: ['#1f93ff'] }),
          ),
        ),
        show_on_sidebar: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the label should appear in the sidebar'),
            v.metadata({ examples: [true] }),
          ),
        ),
      }),
    )
    .output(LabelSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdConversationsConversationIdMessages: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        conversation_id: v.pipe(v.number(), v.integer()),
        after: v.optional(v.pipe(v.number(), v.integer())),
        before: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .output(
      v.partial(
        v.object({
          meta: v.partial(
            v.object({
              labels: v.array(v.string()),
              additional_attributes: v.object({}),
              contact: ContactSchema,
              assignee: AgentSchema,
              agent_last_seen_at: v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
              assignee_last_seen_at: v.nullable(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
              ),
            }),
          ),
          payload: v.pipe(v.array(MessageSchema), v.description('Array of messages')),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdConversationsConversationIdMessages: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        conversation_id: v.pipe(v.number(), v.integer()),
        content: v.pipe(
          v.string(),
          v.description('The content of the message'),
          v.metadata({ examples: ['Hello, how can I help you?'] }),
        ),
        message_type: v.optional(
          v.pipe(
            v.picklist(['outgoing', 'incoming']),
            v.description('The type of the message'),
            v.metadata({ examples: ['outgoing'] }),
          ),
        ),
        private: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Flag to identify if it is a private note'),
            v.metadata({ examples: [false] }),
          ),
        ),
        content_type: v.optional(
          v.pipe(
            v.picklist(['text', 'input_email', 'cards', 'input_select', 'form', 'article']),
            v.description('Content type of the message'),
            v.metadata({ examples: ['text'] }),
          ),
        ),
        content_attributes: v.optional(
          v.pipe(
            v.object({}),
            v.description(
              'Attributes based on the content type. For `input_select`, provide an `items` array with\n`title`, `value`, and optional `description`. WhatsApp list messages use `description`\nas the row subtitle when present.\n\nFor replies, set `in_reply_to` to a Chatwoot message ID in this conversation,\nor `in_reply_to_external_id` to its `source_id`.\n',
            ),
            v.metadata({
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
            }),
          ),
        ),
        source_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'External message ID, returned as `source_id`. Use it with\n`content_attributes.in_reply_to_external_id` to reference this message in a reply.\n',
            ),
            v.metadata({ examples: ['external-message-123'] }),
          ),
        ),
        sender_type: v.optional(
          v.pipe(
            v.literal('AgentBot'),
            v.description(
              'Use `AgentBot` with `sender_id` to send an outgoing message as that bot.\n',
            ),
            v.metadata({ examples: ['AgentBot'] }),
          ),
        ),
        sender_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Agent bot ID when `sender_type` is `AgentBot`.'),
            v.metadata({ examples: [1] }),
          ),
        ),
        echo_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Client-generated ID returned in the response and real-time event to match an optimistic message.\n',
            ),
            v.metadata({ examples: ['client-message-123'] }),
          ),
        ),
        campaign_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The campaign id to which the message belongs'),
            v.metadata({ examples: [1] }),
          ),
        ),
        template_params: v.optional(
          v.pipe(
            v.object({
              name: v.pipe(
                v.string(),
                v.description(
                  'Name of the WhatsApp template (must be approved in WhatsApp Business Manager)',
                ),
                v.metadata({ examples: ['purchase_receipt'] }),
              ),
              category: v.pipe(
                v.picklist([
                  'UTILITY',
                  'MARKETING',
                  'SHIPPING_UPDATE',
                  'TICKET_UPDATE',
                  'ISSUE_RESOLUTION',
                ]),
                v.description('Category of the template'),
                v.metadata({ examples: ['UTILITY'] }),
              ),
              language: v.pipe(
                v.string(),
                v.description('Language code of the template (BCP 47 format)'),
                v.metadata({ examples: ['en_US'] }),
              ),
              content_mode: v.pipe(
                v.optional(v.picklist(['raw_template', 'rendered']), 'rendered'),
                v.description(
                  'Format of the top-level `content` field. Existing clients may send rendered\ncontent or omit this field. Set this to `raw_template` only when `content`\ncontains the original template body placeholders.\n',
                ),
              ),
              processed_params: v.pipe(
                v.partial(
                  v.object({
                    body: v.pipe(
                      v.record(v.string(), v.string()),
                      v.description('Body component parameters with variable placeholders'),
                      v.metadata({ examples: [{ '1': 'Visa', '2': 'Nike', '3': 'Bill' }] }),
                    ),
                    header: v.pipe(
                      v.partial(
                        v.object({
                          media_url: v.pipe(
                            v.pipe(v.string(), v.url()),
                            v.description(
                              'Publicly accessible URL for IMAGE, VIDEO, or DOCUMENT headers',
                            ),
                            v.metadata({
                              examples: [
                                'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
                              ],
                            }),
                          ),
                          media_type: v.pipe(
                            v.picklist(['image', 'video', 'document']),
                            v.description('Type of media for the header'),
                            v.metadata({ examples: ['document'] }),
                          ),
                        }),
                      ),
                      v.description('Header component parameters for media templates'),
                    ),
                    buttons: v.pipe(
                      v.array(
                        v.partial(
                          v.object({
                            type: v.pipe(
                              v.picklist(['url', 'copy_code']),
                              v.description('Type of button parameter'),
                            ),
                            parameter: v.pipe(
                              v.string(),
                              v.description('Dynamic parameter value for the button'),
                              v.metadata({ examples: ['SSFSDFSD'] }),
                            ),
                          }),
                        ),
                      ),
                      v.description('Button component parameters for interactive templates'),
                    ),
                  }),
                ),
                v.description('Processed template parameters organized by component type'),
              ),
            }),
            v.description('WhatsApp template parameters for sending structured messages'),
          ),
        ),
      }),
    )
    .output(v.intersect([GenericIdSchema, MessageSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdConversationsConversationIdMessagesMessageId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        conversation_id: v.pipe(v.number(), v.integer()),
        message_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdConversationsConversationIdMessagesMessageId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        conversation_id: v.pipe(v.number(), v.integer()),
        message_id: v.pipe(v.number(), v.integer()),
        status: v.pipe(
          v.picklist(['sent', 'delivered', 'read', 'failed']),
          v.description('The new status of the message'),
        ),
        external_error: v.optional(
          v.pipe(v.string(), v.description('Error description, stored only when status is failed')),
        ),
      }),
    )
    .output(v.intersect([GenericIdSchema, MessageSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdIntegrationsApps: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()) }))
    .output(
      v.partial(
        v.object({
          payload: v.pipe(
            v.array(IntegrationsAppSchema),
            v.description('Array of Integration apps'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdIntegrationsHooks: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        app_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The ID of app for which integration hook is being created'),
            v.metadata({ examples: [1] }),
          ),
        ),
        inbox_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The inbox ID, if the hook is an inbox hook'),
            v.metadata({ examples: [1] }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The status of the integration (0 for inactive, 1 for active)'),
            v.metadata({ examples: [1] }),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.object({}),
            v.description('The settings required by the integration'),
            v.metadata({ examples: [{}] }),
          ),
        ),
      }),
    )
    .output(IntegrationsHookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdIntegrationsHooksHookId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        hook_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdIntegrationsHooksHookId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        hook_id: v.pipe(v.number(), v.integer()),
        status: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The status of the integration (0 for inactive, 1 for active)'),
            v.metadata({ examples: [1] }),
          ),
        ),
        settings: v.optional(
          v.pipe(
            v.object({}),
            v.description('The settings required by the integration'),
            v.metadata({ examples: [{}] }),
          ),
        ),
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
      v.object({
        profile: v.partial(
          v.object({
            name: v.string(),
            email: v.string(),
            display_name: v.string(),
            message_signature: v.string(),
            phone_number: v.string(),
            current_password: v.string(),
            password: v.string(),
            password_confirmation: v.string(),
            ui_settings: v.object({}),
          }),
        ),
      }),
    )
    .output(UserSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdTeams: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.array(TeamSchema), v.description('Array of teams')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdTeams: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the team'),
            v.metadata({ examples: ['Support Team'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the team'),
            v.metadata({ examples: ['This is a team of support agents'] }),
          ),
        ),
        allow_auto_assign: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If this setting is turned on, the system would automatically assign the conversation to an agent in the team while assigning the conversation to a team',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        icon: v.optional(
          v.pipe(
            v.string(),
            v.description('An emoji or icon shown next to the team'),
            v.metadata({ examples: ['🚀'] }),
          ),
        ),
        icon_color: v.optional(
          v.pipe(
            v.string(),
            v.description('The color used for the team icon'),
            v.metadata({ examples: ['#6C5CE7'] }),
          ),
        ),
      }),
    )
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdTeamsTeamId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        team_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(TeamSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdTeamsTeamId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        team_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdTeamsTeamId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        team_id: v.pipe(v.number(), v.integer()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the team'),
            v.metadata({ examples: ['Support Team'] }),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('The description of the team'),
            v.metadata({ examples: ['This is a team of support agents'] }),
          ),
        ),
        allow_auto_assign: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'If this setting is turned on, the system would automatically assign the conversation to an agent in the team while assigning the conversation to a team',
            ),
            v.metadata({ examples: [true] }),
          ),
        ),
        icon: v.optional(
          v.pipe(
            v.string(),
            v.description('An emoji or icon shown next to the team'),
            v.metadata({ examples: ['🚀'] }),
          ),
        ),
        icon_color: v.optional(
          v.pipe(
            v.string(),
            v.description('The color used for the team icon'),
            v.metadata({ examples: ['#6C5CE7'] }),
          ),
        ),
      }),
    )
    .output(TeamSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdTeamsTeamIdTeamMembers: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        team_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(v.pipe(v.array(AgentSchema), v.description('Array of all agents in the team')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdTeamsTeamIdTeamMembers: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        team_id: v.pipe(v.number(), v.integer()),
        user_ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('IDs of users to be added to the team'),
          v.metadata({ examples: [[1]] }),
        ),
      }),
    )
    .output(v.pipe(v.array(AgentSchema), v.description('Array of all active agents')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdTeamsTeamIdTeamMembers: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        team_id: v.pipe(v.number(), v.integer()),
        user_ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('IDs of users to be deleted from the team'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdTeamsTeamIdTeamMembers: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        team_id: v.pipe(v.number(), v.integer()),
        user_ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('IDs of users to be added to the team'),
          v.metadata({ examples: [[1]] }),
        ),
      }),
    )
    .output(v.pipe(v.array(AgentSchema), v.description('Array of all agents in the team')))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCustomFilters: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        filter_type: v.optional(v.picklist(['conversation', 'contact', 'report'])),
      }),
    )
    .output(v.pipe(v.array(CustomFilterSchema), v.description('Array of custom filters')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdCustomFilters: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        filter_type: v.optional(v.picklist(['conversation', 'contact', 'report'])),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the custom filter'),
            v.metadata({ examples: ['My Custom Filter'] }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['conversation', 'contact', 'report']),
            v.description('The description about the custom filter'),
            v.metadata({ examples: ['conversation'] }),
          ),
        ),
        query: v.optional(
          v.pipe(
            v.object({}),
            v.description('A query that needs to be saved as a custom filter'),
            v.metadata({ examples: [{}] }),
          ),
        ),
      }),
    )
    .output(CustomFilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCustomFiltersCustomFilterId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        custom_filter_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(CustomFilterSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdCustomFiltersCustomFilterId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        custom_filter_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdCustomFiltersCustomFilterId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        custom_filter_id: v.pipe(v.number(), v.integer()),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('The name of the custom filter'),
            v.metadata({ examples: ['My Custom Filter'] }),
          ),
        ),
        type: v.optional(
          v.pipe(
            v.picklist(['conversation', 'contact', 'report']),
            v.description('The description about the custom filter'),
            v.metadata({ examples: ['conversation'] }),
          ),
        ),
        query: v.optional(
          v.pipe(
            v.object({}),
            v.description('A query that needs to be saved as a custom filter'),
            v.metadata({ examples: [{}] }),
          ),
        ),
      }),
    )
    .output(CustomFilterSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdWebhooks: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()) }))
    .output(v.pipe(v.array(WebhookSchema), v.description('Array of webhook objects')))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdWebhooks: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description('The url where the events should be sent'),
            v.metadata({ examples: ['https://example.com/webhook'] }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the webhook'))),
        subscriptions: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.description('The events you want to subscribe to.'),
            v.metadata({ examples: [['conversation_created', 'conversation_status_changed']] }),
          ),
        ),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdWebhooksWebhookId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        webhook_id: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdWebhooksWebhookId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        webhook_id: v.pipe(v.number(), v.integer()),
        url: v.optional(
          v.pipe(
            v.string(),
            v.description('The url where the events should be sent'),
            v.metadata({ examples: ['https://example.com/webhook'] }),
          ),
        ),
        name: v.optional(v.pipe(v.string(), v.description('The name of the webhook'))),
        subscriptions: v.optional(
          v.pipe(
            v.array(
              v.picklist([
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
            ),
            v.description('The events you want to subscribe to.'),
            v.metadata({ examples: [['conversation_created', 'conversation_status_changed']] }),
          ),
        ),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdReportingEvents: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        since: v.optional(v.string()),
        until: v.optional(v.string()),
        inbox_id: v.optional(v.number()),
        user_id: v.optional(v.number()),
        name: v.optional(v.string()),
      }),
    )
    .output(ReportingEventsListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReports: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        metric: v.picklist([
          'conversations_count',
          'incoming_messages_count',
          'outgoing_messages_count',
          'avg_first_response_time',
          'avg_resolution_time',
          'resolutions_count',
        ]),
        type: v.picklist(['account', 'agent', 'inbox', 'label', 'team']),
        id: v.optional(v.string()),
        since: v.optional(v.string()),
        until: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.array(v.partial(v.object({ value: v.string(), timestamp: v.number() }))),
        v.description('Array of date based conversation statistics'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReportsSummary: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        type: v.picklist(['account', 'agent', 'inbox', 'label', 'team']),
        id: v.optional(v.string()),
        since: v.optional(v.string()),
        until: v.optional(v.string()),
      }),
    )
    .output(AccountSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReportsConversations: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()), type: v.literal('account') }))
    .output(
      v.pipe(
        v.partial(v.object({ open: v.number(), unattended: v.number(), unassigned: v.number() })),
        v.description('Object of account conversation metrics'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReportsConversations: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        type: v.literal('agent'),
        user_id: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.array(AgentConversationMetricsSchema),
        v.description('Array of agent based conversation metrics'),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdSummaryReportsChannel: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        since: v.optional(v.string()),
        until: v.optional(v.string()),
      }),
    )
    .output(ChannelSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdSummaryReportsInbox: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        since: v.optional(v.string()),
        until: v.optional(v.string()),
        business_hours: v.optional(v.boolean()),
      }),
    )
    .output(InboxSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdSummaryReportsAgent: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        since: v.optional(v.string()),
        until: v.optional(v.string()),
        business_hours: v.optional(v.boolean()),
      }),
    )
    .output(AgentSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdSummaryReportsTeam: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        since: v.optional(v.string()),
        until: v.optional(v.string()),
        business_hours: v.optional(v.boolean()),
      }),
    )
    .output(TeamSummarySchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReportsFirstResponseTimeDistribution: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        since: v.optional(v.string()),
        until: v.optional(v.string()),
      }),
    )
    .output(FirstResponseTimeDistributionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReportsInboxLabelMatrix: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        since: v.optional(v.string()),
        until: v.optional(v.string()),
        inbox_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
        label_ids: v.optional(v.array(v.pipe(v.number(), v.integer()))),
      }),
    )
    .output(InboxLabelMatrixSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV2AccountsAccountIdReportsOutgoingMessagesCount: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        since: v.optional(v.string()),
        until: v.optional(v.string()),
        group_by: v.picklist(['agent', 'team', 'inbox', 'label']),
      }),
    )
    .output(OutgoingMessagesCountSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCampaigns: t.procedure
    .input(v.object({ account_id: v.pipe(v.number(), v.integer()) }))
    .output(v.array(CampaignSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postApiV1AccountsAccountIdCampaigns: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        campaign: v.pipe(
          v.intersect([
            CampaignFieldsSchema,
            v.pipe(
              v.looseObject({}),
              v.check((input) => ['title', 'inbox_id', 'message'].every((key) => key in input)),
            ),
            v.union([
              v.pipe(
                v.object({ trigger_rules: v.object({ url: v.pipe(v.string(), v.url()) }) }),
                v.description(
                  'For a Website inbox, supply URL trigger rules. An audience is not required.',
                ),
              ),
              v.pipe(
                v.pipe(
                  v.looseObject({}),
                  v.check((input) => ['audience'].every((key) => key in input)),
                ),
                v.description(
                  'For an SMS or Twilio SMS inbox, supply at least one audience label.',
                ),
              ),
              v.pipe(
                v.pipe(
                  v.looseObject({}),
                  v.check((input) => ['audience', 'template_params'].every((key) => key in input)),
                ),
                v.description(
                  'For a WhatsApp Cloud inbox with campaigns enabled, supply audience labels and template parameters.',
                ),
              ),
            ]),
          ]),
          v.description(
            'Choose the variant matching the inbox referenced by inbox_id. The channel type is stored on the inbox and cannot be inferred from this request by a schema validator. These variants describe the inputs needed for delivery; creation can accept incomplete inputs without guaranteeing that the campaign will send.',
          ),
        ),
      }),
    )
    .output(CampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getApiV1AccountsAccountIdCampaignsId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
      }),
    )
    .output(CampaignSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteApiV1AccountsAccountIdCampaignsId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchApiV1AccountsAccountIdCampaignsId: t.procedure
    .input(
      v.object({
        account_id: v.pipe(v.number(), v.integer()),
        id: v.pipe(v.number(), v.integer()),
        campaign: CampaignFieldsSchema,
      }),
    )
    .output(CampaignSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
