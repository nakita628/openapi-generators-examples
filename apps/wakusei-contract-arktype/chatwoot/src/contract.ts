import { oc } from '@orpc/contract'
import { type } from 'arktype'
import {
  AccountCreateUpdatePayloadSchema,
  AccountDetailSchema,
  AccountShowResponseSchema,
  AccountSummarySchema,
  AccountUserSchema,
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
  ConversationMessagesSchema,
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
  PlatformAccountSchema,
  PlatformAgentBotCreateUpdatePayloadSchema,
  PortalItemSchema,
  PortalSchema,
  PortalSingleSchema,
  PublicContactRecordSchema,
  PublicContactSchema,
  PublicConversationSchema,
  PublicInboxSchema,
  PublicMessageSchema,
  ReportingEventSchema,
  ReportingEventsListResponseSchema,
  TeamSchema,
  TeamSummarySchema,
  UserCreateUpdatePayloadSchema,
  UserSchema,
  WebhookSchema,
} from './components'

export const contract = {
  postPlatformApiV1Accounts: oc
    .route({
      method: 'POST',
      path: '/platform/api/v1/accounts',
      tags: ['Accounts'],
      summary: 'Create an Account',
      description: 'Create an Account',
      successDescription: 'Success',
    })
    .input(AccountCreateUpdatePayloadSchema)
    .output(PlatformAccountSchema),
  getPlatformApiV1AccountsAccountId: oc
    .route({
      method: 'GET',
      path: '/platform/api/v1/accounts/{account_id}',
      tags: ['Accounts'],
      summary: 'Get an account details',
      description: 'Get the details of an account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PlatformAccountSchema),
  deletePlatformApiV1AccountsAccountId: oc
    .route({
      method: 'DELETE',
      path: '/platform/api/v1/accounts/{account_id}',
      tags: ['Accounts'],
      summary: 'Delete an Account',
      description: 'Delete an Account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchPlatformApiV1AccountsAccountId: oc
    .route({
      method: 'PATCH',
      path: '/platform/api/v1/accounts/{account_id}',
      tags: ['Accounts'],
      summary: 'Update an account',
      description: "Update an account's attributes",
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string').describe('Name of the account'),
        'locale?': type('string').describe('The locale of the account'),
        'domain?': type('string').describe('The domain of the account'),
        'support_email?': type('string').describe('The support email of the account'),
        'status?': type("'active' | 'suspended'").describe('The status of the account'),
        'limits?': type({}).describe('The limits of the account'),
        'custom_attributes?': type({}).describe('The custom attributes of the account'),
      }),
    )
    .output(PlatformAccountSchema),
  getPlatformApiV1AccountsAccountIdAccountUsers: oc
    .route({
      method: 'GET',
      path: '/platform/api/v1/accounts/{account_id}/account_users',
      tags: ['Account Users'],
      summary: 'List all Account Users',
      description: 'List all account users',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AccountUserSchema),
  postPlatformApiV1AccountsAccountIdAccountUsers: oc
    .route({
      method: 'POST',
      path: '/platform/api/v1/accounts/{account_id}/account_users',
      tags: ['Account Users'],
      summary: 'Create an Account User',
      description: 'Create an Account User',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        user_id: type('number.integer').describe('The ID of the user'),
        role: type('string').describe('whether user is an administrator or agent'),
      }),
    )
    .output(
      type({
        'account_id?': type('number.integer').describe('The ID of the account'),
        'user_id?': type('number.integer').describe('The ID of the user'),
        'role?': type('string').describe('whether user is an administrator or agent'),
      }),
    ),
  deletePlatformApiV1AccountsAccountIdAccountUsers: oc
    .route({
      method: 'DELETE',
      path: '/platform/api/v1/accounts/{account_id}/account_users',
      tags: ['Account Users'],
      summary: 'Delete an Account User',
      description: 'Delete an Account User',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getPlatformApiV1AgentBots: oc
    .route({
      method: 'GET',
      path: '/platform/api/v1/agent_bots',
      tags: ['AgentBots'],
      summary: 'List all AgentBots',
      description: 'List all agent bots available',
      successDescription: 'Success',
    })
    .output(type(AgentBotSchema).array().describe('Array of agent bots')),
  postPlatformApiV1AgentBots: oc
    .route({
      method: 'POST',
      path: '/platform/api/v1/agent_bots',
      tags: ['AgentBots'],
      summary: 'Create an Agent Bot',
      description: 'Create an agent bot',
      successDescription: 'Success',
    })
    .input(PlatformAgentBotCreateUpdatePayloadSchema)
    .output(AgentBotSchema),
  getPlatformApiV1AgentBotsId: oc
    .route({
      method: 'GET',
      path: '/platform/api/v1/agent_bots/{id}',
      tags: ['AgentBots'],
      summary: 'Get an agent bot details',
      description: 'Get the details of an agent bot',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AgentBotSchema),
  deletePlatformApiV1AgentBotsId: oc
    .route({
      method: 'DELETE',
      path: '/platform/api/v1/agent_bots/{id}',
      tags: ['AgentBots'],
      summary: 'Delete an AgentBot',
      description: 'Delete an AgentBot',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchPlatformApiV1AgentBotsId: oc
    .route({
      method: 'PATCH',
      path: '/platform/api/v1/agent_bots/{id}',
      tags: ['AgentBots'],
      summary: 'Update an agent bot',
      description: "Update an agent bot's attributes",
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string').describe('The name of the agent bot'),
        'description?': type('string').describe('The description of the agent bot'),
        'outgoing_url?': type('string').describe('The webhook URL for the bot'),
        'account_id?': type('number.integer').describe(
          'The account ID to associate the agent bot with',
        ),
        'avatar?': type('File').describe(
          'Send the form data with the avatar image binary or use the avatar_url',
        ),
        'avatar_url?': type('string').describe(
          'The url to a jpeg, png file for the agent bot avatar',
        ),
      }),
    )
    .output(AgentBotSchema),
  postPlatformApiV1Users: oc
    .route({
      method: 'POST',
      path: '/platform/api/v1/users',
      tags: ['Users'],
      summary: 'Create a User',
      description: 'Create a User',
      successDescription: 'Success',
    })
    .input(UserCreateUpdatePayloadSchema)
    .output(UserSchema),
  getPlatformApiV1UsersId: oc
    .route({
      method: 'GET',
      path: '/platform/api/v1/users/{id}',
      tags: ['Users'],
      summary: 'Get an user details',
      description: 'Get the details of an user',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(UserSchema),
  deletePlatformApiV1UsersId: oc
    .route({
      method: 'DELETE',
      path: '/platform/api/v1/users/{id}',
      tags: ['Users'],
      summary: 'Delete a User',
      description: 'Delete a User',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchPlatformApiV1UsersId: oc
    .route({
      method: 'PATCH',
      path: '/platform/api/v1/users/{id}',
      tags: ['Users'],
      summary: 'Update a user',
      description: "Update a user's attributes",
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string').describe('Name of the user'),
        'display_name?': type('string').describe('Display name of the user'),
        'email?': type('string').describe('Email of the user'),
        'password?': type('string').describe(
          'Password must contain uppercase, lowercase letters, number and a special character',
        ),
        'custom_attributes?': type({}).describe(
          'Custom attributes you want to associate with the user',
        ),
      }),
    )
    .output(UserSchema),
  getPlatformApiV1UsersIdLogin: oc
    .route({
      method: 'GET',
      path: '/platform/api/v1/users/{id}/login',
      tags: ['Users'],
      summary: 'Get User SSO Link',
      description: 'Get the sso link of a user',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'url?': type('string').describe('SSO url to autenticate the user') })),
  postPlatformApiV1UsersIdToken: oc
    .route({
      method: 'POST',
      path: '/platform/api/v1/users/{id}/token',
      tags: ['Users'],
      summary: 'Get User Access Token',
      description: 'Get the access token of a user',
      successDescription: 'Success',
    })
    .input(
      type({
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'access_token?': type('string').describe('Access token of the user'),
        'expiry?': type('number.integer | null').describe('Expiry timestamp'),
        'user?': type({
          'id?': type('number.integer').describe('User ID'),
          'name?': type('string').describe("User's full name"),
          'display_name?': type('string').describe("User's display name"),
          'email?': type('string').describe("User's email address"),
          'pubsub_token?': type('string').describe("User's pubsub token"),
        }),
      }),
    ),
  getPublicApiV1InboxesInboxIdentifier: oc
    .route({
      method: 'GET',
      path: '/public/api/v1/inboxes/{inbox_identifier}',
      tags: ['Inbox API'],
      summary: 'Inbox details',
      description: 'Get the details of an inbox',
      successDescription: 'Success',
    })
    .input(type({ inbox_identifier: type('string') }))
    .output(PublicInboxSchema),
  postPublicApiV1InboxesInboxIdentifierContacts: oc
    .route({
      method: 'POST',
      path: '/public/api/v1/inboxes/{inbox_identifier}/contacts',
      tags: ['Contacts API'],
      summary: 'Create a contact',
      description: 'Create a contact',
      successDescription: 'Success',
    })
    .input(
      type({
        inbox_identifier: type('string'),
        'identifier?': type('string').describe('External identifier of the contact'),
        'identifier_hash?': type('string').describe(
          'Identifier hash prepared for HMAC authentication',
        ),
        'email?': type('string').describe('Email of the contact'),
        'name?': type('string').describe('Name of the contact'),
        'phone_number?': type('string').describe('Phone number of the contact'),
        'avatar?': type('File').describe(
          'Send the form data with the avatar image binary or use the avatar_url',
        ),
        'custom_attributes?': type({}).describe('Custom attributes of the customer'),
      }),
    )
    .output(PublicContactSchema),
  getPublicApiV1InboxesInboxIdentifierContactsContactIdentifier: oc
    .route({
      method: 'GET',
      path: '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}',
      tags: ['Contacts API'],
      summary: 'Get a contact',
      description: 'Get the details of a contact',
      successDescription: 'Success',
    })
    .input(type({ inbox_identifier: type('string'), contact_identifier: type('string') }))
    .output(PublicContactSchema),
  patchPublicApiV1InboxesInboxIdentifierContactsContactIdentifier: oc
    .route({
      method: 'PATCH',
      path: '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}',
      tags: ['Contacts API'],
      summary: 'Update a contact',
      description: "Update a contact's attributes",
      successDescription: 'Success',
    })
    .input(
      type({
        inbox_identifier: type('string'),
        contact_identifier: type('string'),
        'identifier?': type('string').describe('External identifier of the contact'),
        'identifier_hash?': type('string').describe(
          'Identifier hash prepared for HMAC authentication',
        ),
        'email?': type('string').describe('Email of the contact'),
        'name?': type('string').describe('Name of the contact'),
        'phone_number?': type('string').describe('Phone number of the contact'),
        'avatar?': type('File').describe(
          'Send the form data with the avatar image binary or use the avatar_url',
        ),
        'custom_attributes?': type({}).describe('Custom attributes of the customer'),
      }),
    )
    .output(PublicContactRecordSchema),
  getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversations: oc
    .route({
      method: 'GET',
      path: '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations',
      tags: ['Conversations API'],
      summary: 'List all conversations',
      description: 'List all conversations for the contact',
      successDescription: 'Success',
    })
    .input(
      type({
        inbox_identifier: type('string'),
        contact_identifier: type('string'),
        'identifier_hash?': type('string'),
      }),
    )
    .output(type(PublicConversationSchema).array().describe('Array of conversations')),
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversations: oc
    .route({
      method: 'POST',
      path: '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations',
      tags: ['Conversations API'],
      summary: 'Create a conversation',
      description: 'Create a conversation',
      successDescription: 'Success',
    })
    .input(
      type({
        inbox_identifier: type('string'),
        contact_identifier: type('string'),
        'identifier_hash?': type('string'),
        'custom_attributes?': type({}).describe('Custom attributes of the conversation'),
      }),
    )
    .output(PublicConversationSchema),
  getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationId: oc
    .route({
      method: 'GET',
      path: '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}',
      tags: ['Conversations API'],
      summary: 'Get a single conversation',
      description: 'Retrieves the details of a specific conversation',
      successDescription: 'Success',
    })
    .input(
      type({
        inbox_identifier: type('string'),
        contact_identifier: type('string'),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'identifier_hash?': type('string'),
      }),
    )
    .output(PublicConversationSchema),
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleStatus:
    oc
      .route({
        method: 'POST',
        path: '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}/toggle_status',
        tags: ['Conversations API'],
        summary: 'Resolve a conversation',
        description: 'Marks a conversation as resolved',
        successDescription: 'Conversation resolved successfully',
      })
      .input(
        type({
          inbox_identifier: type('string'),
          contact_identifier: type('string'),
          conversation_id: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'identifier_hash?': type('string'),
        }),
      )
      .output(PublicConversationSchema),
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdToggleTyping:
    oc
      .route({
        method: 'POST',
        path: '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}/toggle_typing',
        tags: ['Conversations API'],
        summary: 'Toggle typing status',
        description: 'Toggles the typing status in a conversation',
        successDescription: 'Typing status toggled successfully',
      })
      .input(
        type({
          inbox_identifier: type('string'),
          contact_identifier: type('string'),
          conversation_id: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'identifier_hash?': type('string'),
          typing_status: type('string'),
        }),
      ),
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdUpdateLastSeen:
    oc
      .route({
        method: 'POST',
        path: '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}/update_last_seen',
        tags: ['Conversations API'],
        summary: 'Update last seen and mark messages read',
        description:
          "Updates the contact's last seen time for the conversation and marks agent messages\nsent before that time as read. Use this to send read receipts from a custom client\nbuilt on the API channel, so agents can see when the contact has read their messages.\n",
        successDescription: 'Last seen updated successfully',
      })
      .input(
        type({
          inbox_identifier: type('string'),
          contact_identifier: type('string'),
          conversation_id: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'identifier_hash?': type('string'),
        }),
      ),
  getPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessages:
    oc
      .route({
        method: 'GET',
        path: '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}/messages',
        tags: ['Messages API'],
        summary: 'List all messages',
        description: 'List all messages in the conversation',
        successDescription: 'Success',
      })
      .input(
        type({
          inbox_identifier: type('string'),
          contact_identifier: type('string'),
          conversation_id: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'identifier_hash?': type('string'),
        }),
      )
      .output(type(PublicMessageSchema).array().describe('Array of messages')),
  postPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessages:
    oc
      .route({
        method: 'POST',
        path: '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}/messages',
        tags: ['Messages API'],
        summary: 'Create a message',
        description: 'Create a message',
        successDescription: 'Success',
      })
      .input(
        type({
          inbox_identifier: type('string'),
          contact_identifier: type('string'),
          conversation_id: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'identifier_hash?': type('string'),
          'content?': type('string').describe('Content for the message'),
          'echo_id?': type('string').describe(
            'Temporary identifier which will be passed back via websockets',
          ),
        }),
      )
      .output(PublicMessageSchema),
  patchPublicApiV1InboxesInboxIdentifierContactsContactIdentifierConversationsConversationIdMessagesMessageId:
    oc
      .route({
        method: 'PATCH',
        path: '/public/api/v1/inboxes/{inbox_identifier}/contacts/{contact_identifier}/conversations/{conversation_id}/messages/{message_id}',
        tags: ['Messages API'],
        summary: 'Update a message',
        description: 'Update a message',
        successDescription: 'Success',
      })
      .input(
        type({
          inbox_identifier: type('string'),
          contact_identifier: type('string'),
          conversation_id: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          message_id: type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          }),
          'identifier_hash?': type('string'),
          'submitted_values?': type({
            'name?': type('string').describe('The name of the submiitted value'),
            'title?': type('string').describe('The title of the submitted value'),
            'value?': type('string').describe('The value of the submitted value'),
            'csat_survey_response?': type({
              'feedback_message?': type('string').describe(
                'The feedback message of the CSAT survey response',
              ),
              'rating?': type('number.integer').describe('The rating of the CSAT survey response'),
            }).describe('The CSAT survey response'),
          }).describe('Replies to the Bot Message Types'),
        }),
      )
      .output(PublicMessageSchema),
  getSurveyResponsesConversationUuid: oc
    .route({
      method: 'GET',
      path: '/survey/responses/{conversation_uuid}',
      tags: ['CSAT Survey Page'],
      summary: 'Get CSAT survey page',
      description:
        'You can redirect the client to this URL, instead of implementing the CSAT survey component yourself.',
      successDescription: 'Success',
    })
    .input(
      type({
        conversation_uuid: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  getApiV1AccountsAccountId: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}',
      tags: ['Account'],
      summary: 'Get account details',
      description: 'Get the details of the current account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AccountShowResponseSchema),
  patchApiV1AccountsAccountId: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/accounts/{account_id}',
      tags: ['Account'],
      summary: 'Update account',
      description: 'Update account details, settings, and custom attributes',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string').describe('Name of the account'),
        'locale?': type('string').describe('The locale of the account'),
        'domain?': type('string').describe('The domain of the account'),
        'support_email?': type('string').describe('The support email of the account'),
        'auto_resolve_after?': type(
          'number.integer >= 10 & number.integer <= 1439856 | null',
        ).describe('Auto resolve conversations after specified minutes'),
        'auto_resolve_message?': type('string | null').describe(
          'Message to send when auto resolving',
        ),
        'auto_resolve_ignore_waiting?': type('boolean | null').describe(
          'Whether to ignore waiting conversations for auto resolve',
        ),
        'industry?': type('string').describe('Industry type'),
        'company_size?': type('string').describe('Company size'),
        'timezone?': type('string').describe('Account timezone'),
      }),
    )
    .output(AccountDetailSchema),
  getApiV1AccountsAccountIdAuditLogs: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/audit_logs',
      tags: ['Audit Logs'],
      summary: 'List Audit Logs in Account',
      description:
        'Get Details of Audit Log entries for an Account. This endpoint is only available in Enterprise editions and requires the audit_logs feature to be enabled.',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'q?': type('string'),
        'types?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'since?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'until?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type("'desc' | 'asc'"),
      }),
    )
    .output(
      type({
        'per_page?': type('number.integer').describe('Number of items per page'),
        'total_entries?': type('number.integer').describe('Total number of audit log entries'),
        'current_page?': type('number.integer').describe('Current page number'),
        'audit_logs?': type(AuditLogSchema).array().describe('Array of audit log entries'),
      }),
    ),
  getApiV1AccountsAccountIdAgentBots: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/agent_bots',
      tags: ['Account AgentBots'],
      summary: 'List all AgentBots',
      description: 'List all agent bots available for the current account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(AgentBotSchema).array().describe('Array of agent bots')),
  postApiV1AccountsAccountIdAgentBots: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/agent_bots',
      tags: ['Account AgentBots'],
      summary: 'Create an Agent Bot',
      description: 'Create an agent bot in the account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string').describe('The name of the agent bot'),
        'description?': type('string').describe('The description of the agent bot'),
        'outgoing_url?': type('string').describe('The webhook URL for the bot'),
        'avatar?': type('File').describe(
          'Send the form data with the avatar image binary or use the avatar_url',
        ),
        'avatar_url?': type('string').describe(
          'The url to a jpeg, png file for the agent bot avatar',
        ),
        'bot_type?': type('number.integer').describe('The type of the bot (0 for webhook)'),
        'bot_config?': type({}).describe('The configuration for the bot'),
      }),
    )
    .output(AgentBotSchema),
  getApiV1AccountsAccountIdAgentBotsId: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/agent_bots/{id}',
      tags: ['Account AgentBots'],
      summary: 'Get an agent bot details',
      description: 'Get the details of an agent bot in the account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AgentBotSchema),
  deleteApiV1AccountsAccountIdAgentBotsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/accounts/{account_id}/agent_bots/{id}',
      tags: ['Account AgentBots'],
      summary: 'Delete an AgentBot',
      description: 'Delete an AgentBot from the account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchApiV1AccountsAccountIdAgentBotsId: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/accounts/{account_id}/agent_bots/{id}',
      tags: ['Account AgentBots'],
      summary: 'Update an agent bot',
      description: "Update an agent bot's attributes",
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string').describe('The name of the agent bot'),
        'description?': type('string').describe('The description of the agent bot'),
        'outgoing_url?': type('string').describe('The webhook URL for the bot'),
        'avatar?': type('File').describe(
          'Send the form data with the avatar image binary or use the avatar_url',
        ),
        'avatar_url?': type('string').describe(
          'The url to a jpeg, png file for the agent bot avatar',
        ),
        'bot_type?': type('number.integer').describe('The type of the bot (0 for webhook)'),
        'bot_config?': type({}).describe('The configuration for the bot'),
      }),
    )
    .output(AgentBotSchema),
  getApiV1AccountsAccountIdAgents: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/agents',
      tags: ['Agents'],
      summary: 'List Agents in Account',
      description: 'Get Details of Agents in an Account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(AgentSchema).array().describe('Array of all active agents')),
  postApiV1AccountsAccountIdAgents: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/agents',
      tags: ['Agents'],
      summary: 'Add a New Agent',
      description: 'Add a new Agent to Account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        name: type('string').describe('Full Name of the agent'),
        email: type('string').describe('Email of the Agent'),
        role: type("'agent' | 'administrator'").describe('Whether its administrator or agent'),
        'availability?': type("'online' | 'busy' | 'offline'").describe(
          'The configured availability of the agent.',
        ),
        'auto_offline?': type('boolean').describe(
          'Whether the agent is automatically marked offline when they are away.',
        ),
      }),
    )
    .output(AgentSchema),
  deleteApiV1AccountsAccountIdAgentsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/accounts/{account_id}/agents/{id}',
      tags: ['Agents'],
      summary: 'Remove an Agent from Account',
      description: 'Remove an Agent from Account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchApiV1AccountsAccountIdAgentsId: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/accounts/{account_id}/agents/{id}',
      tags: ['Agents'],
      summary: 'Update Agent in Account',
      description: 'Update an Agent in Account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        role: type("'agent' | 'administrator'").describe('Whether its administrator or agent'),
        'availability?': type("'online' | 'busy' | 'offline'").describe(
          'The configured availability of the agent.',
        ),
        'auto_offline?': type('boolean').describe(
          'Whether the agent is automatically marked offline when they are away.',
        ),
      }),
    )
    .output(AgentSchema),
  getApiV1AccountsAccountIdCannedResponses: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/canned_responses',
      tags: ['Canned Responses'],
      summary: 'List all Canned Responses in an Account',
      description: 'Get Details of Canned Responses in an Account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(CannedResponseSchema).array().describe('Array of all canned responses')),
  postApiV1AccountsAccountIdCannedResponses: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/canned_responses',
      tags: ['Canned Responses'],
      summary: 'Add a New Canned Response',
      description: 'Add a new Canned Response to Account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'content?': type('string').describe('Message content for canned response'),
        'short_code?': type('string').describe(
          'Short Code for quick access of the canned response',
        ),
      }),
    )
    .output(CannedResponseSchema),
  deleteApiV1AccountsAccountIdCannedResponsesId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/accounts/{account_id}/canned_responses/{id}',
      tags: ['Canned Responses'],
      summary: 'Remove a Canned Response from Account',
      description: 'Remove a Canned Response from Account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchApiV1AccountsAccountIdCannedResponsesId: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/accounts/{account_id}/canned_responses/{id}',
      tags: ['Canned Responses'],
      summary: 'Update Canned Response in Account',
      description: 'Update a Canned Response in Account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'content?': type('string').describe('Message content for canned response'),
        'short_code?': type('string').describe(
          'Short Code for quick access of the canned response',
        ),
      }),
    )
    .output(CannedResponseSchema),
  getApiV1AccountsAccountIdCustomAttributeDefinitions: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/custom_attribute_definitions',
      tags: ['Custom Attributes'],
      summary: 'List all custom attributes in an account',
      description: 'Get details of custom attributes in an Account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        attribute_model: type("'0' | '1'"),
      }),
    )
    .output(type(CustomAttributeSchema).array().describe('Array of all custom attributes')),
  postApiV1AccountsAccountIdCustomAttributeDefinitions: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/custom_attribute_definitions',
      tags: ['Custom Attributes'],
      summary: 'Add a new custom attribute',
      description: 'Add a new custom attribute to account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'attribute_display_name?': type('string').describe('Attribute display name'),
        'attribute_display_type?': type('number.integer').describe(
          'Attribute display type (text- 0, number- 1, currency- 2, percent- 3, link- 4, date- 5, list- 6, checkbox- 7)',
        ),
        'attribute_description?': type('string').describe('Attribute description'),
        'attribute_key?': type('string').describe('Attribute unique key value'),
        'attribute_values?': type('string[]').describe('Attribute values'),
        'attribute_model?': type('number.integer').describe(
          'Attribute type(conversation_attribute- 0, contact_attribute- 1)',
        ),
        'regex_pattern?': type('string').describe(
          'Regex pattern (Only applicable for type- text). The regex pattern is used to validate the attribute value(s).',
        ),
        'regex_cue?': type('string').describe(
          'Regex cue message (Only applicable for type- text). The cue message is shown when the regex pattern is not matched.',
        ),
      }),
    )
    .output(CustomAttributeSchema),
  getApiV1AccountsAccountIdCustomAttributeDefinitionsId: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/custom_attribute_definitions/{id}',
      tags: ['Custom Attributes'],
      summary: 'Get a custom attribute details',
      description: 'Get the details of a custom attribute in the account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CustomAttributeSchema),
  deleteApiV1AccountsAccountIdCustomAttributeDefinitionsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/accounts/{account_id}/custom_attribute_definitions/{id}',
      tags: ['Custom Attributes'],
      summary: 'Remove a custom attribute from account',
      description: 'Remove a custom attribute from account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchApiV1AccountsAccountIdCustomAttributeDefinitionsId: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/accounts/{account_id}/custom_attribute_definitions/{id}',
      tags: ['Custom Attributes'],
      summary: 'Update custom attribute in Account',
      description: 'Update a custom attribute in account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'attribute_display_name?': type('string').describe('Attribute display name'),
        'attribute_display_type?': type('number.integer').describe(
          'Attribute display type (text- 0, number- 1, currency- 2, percent- 3, link- 4, date- 5, list- 6, checkbox- 7)',
        ),
        'attribute_description?': type('string').describe('Attribute description'),
        'attribute_key?': type('string').describe('Attribute unique key value'),
        'attribute_values?': type('string[]').describe('Attribute values'),
        'attribute_model?': type('number.integer').describe(
          'Attribute type(conversation_attribute- 0, contact_attribute- 1)',
        ),
        'regex_pattern?': type('string').describe(
          'Regex pattern (Only applicable for type- text). The regex pattern is used to validate the attribute value(s).',
        ),
        'regex_cue?': type('string').describe(
          'Regex cue message (Only applicable for type- text). The cue message is shown when the regex pattern is not matched.',
        ),
      }),
    )
    .output(CustomAttributeSchema),
  getApiV1AccountsAccountIdContacts: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/contacts',
      tags: ['Contacts'],
      summary: 'List Contacts',
      description:
        'Listing all the resolved contacts with pagination (Page size = 15). Resolved contacts are the ones with a value for identifier, email or phone number',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'sort?': type(
          "'name' | 'email' | 'phone_number' | 'last_activity_at' | '-name' | '-email' | '-phone_number' | '-last_activity_at'",
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ContactsListResponseSchema),
  postApiV1AccountsAccountIdContacts: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/contacts',
      tags: ['Contacts'],
      summary: 'Create Contact',
      description: 'Create a new Contact',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        inbox_id: type('number').describe('ID of the inbox to which the contact belongs'),
        'name?': type('string').describe('name of the contact'),
        'email?': type('string').describe('email of the contact'),
        'blocked?': type('boolean').describe('whether the contact is blocked or not'),
        'phone_number?': type('string').describe('phone number of the contact'),
        'avatar?': type('File').describe(
          'Send the form data with the avatar image binary or use the avatar_url',
        ),
        'avatar_url?': type('string').describe(
          'The url to a jpeg, png file for the contact avatar',
        ),
        'identifier?': type('string').describe(
          'A unique identifier for the contact in external system',
        ),
        'additional_attributes?': type({}).describe(
          'An object where you can store additional attributes for contact. example {"type":"customer", "age":30}',
        ),
        'custom_attributes?': type({}).describe(
          'An object where you can store custom attributes for contact. example {"type":"customer", "age":30}, this should have a valid custom attribute definition.',
        ),
      }),
    )
    .output(ExtendedContactSchema),
  getApiV1AccountsAccountIdContactsId: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/contacts/{id}',
      tags: ['Contacts'],
      summary: 'Show Contact',
      description: 'Get a contact belonging to the account using ID',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(ContactShowResponseSchema),
  putApiV1AccountsAccountIdContactsId: oc
    .route({
      method: 'PUT',
      path: '/api/v1/accounts/{account_id}/contacts/{id}',
      tags: ['Contacts'],
      summary: 'Update Contact',
      description: 'Update a contact belonging to the account using ID',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'name?': type('string').describe('name of the contact'),
        'email?': type('string').describe('email of the contact'),
        'blocked?': type('boolean').describe('whether the contact is blocked or not'),
        'phone_number?': type('string').describe('phone number of the contact'),
        'avatar?': type('File').describe(
          'Send the form data with the avatar image binary or use the avatar_url',
        ),
        'avatar_url?': type('string').describe(
          'The url to a jpeg, png file for the contact avatar',
        ),
        'identifier?': type('string').describe(
          'A unique identifier for the contact in external system',
        ),
        'additional_attributes?': type({}).describe(
          'An object where you can store additional attributes for contact. example {"type":"customer", "age":30}',
        ),
        'custom_attributes?': type({}).describe(
          'An object where you can store custom attributes for contact. example {"type":"customer", "age":30}, this should have a valid custom attribute definition.',
        ),
      }),
    )
    .output(ContactBaseSchema),
  deleteApiV1AccountsAccountIdContactsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/accounts/{account_id}/contacts/{id}',
      tags: ['Contacts'],
      summary: 'Delete Contact',
      description: 'Delete a contact belonging to the account using ID',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  getApiV1AccountsAccountIdContactsIdConversations: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/contacts/{id}/conversations',
      tags: ['Contacts'],
      summary: 'Contact Conversations',
      description: 'Get conversations associated with that contact',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(ContactConversationsResponseSchema),
  getApiV1AccountsAccountIdContactsIdLabels: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/contacts/{id}/labels',
      tags: ['Contact Labels'],
      summary: 'List Labels',
      description: 'Lists all the labels of a contact',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(ContactLabelsSchema),
  postApiV1AccountsAccountIdContactsIdLabels: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/contacts/{id}/labels',
      tags: ['Contact Labels'],
      summary: 'Add Labels',
      description:
        'Add labels to a contact. Note that this API would overwrite the existing list of labels associated to the conversation.',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        labels: type('string[]').describe('Array of labels (comma-separated strings)'),
      }),
    )
    .output(ContactLabelsSchema),
  getApiV1AccountsAccountIdContactsSearch: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/contacts/search',
      tags: ['Contacts'],
      summary: 'Search Contacts',
      description:
        'Search the resolved contacts using a search key, currently supports email search (Page size = 15). Resolved contacts are the ones with a value for identifier, email or phone number',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'q?': type('string'),
        'sort?': type(
          "'name' | 'email' | 'phone_number' | 'last_activity_at' | '-name' | '-email' | '-phone_number' | '-last_activity_at'",
        ),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ContactsListResponseSchema),
  postApiV1AccountsAccountIdContactsFilter: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/contacts/filter',
      tags: ['Contacts'],
      summary: 'Contact Filter',
      description: 'Filter contacts with custom filter options and pagination',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'payload?': type(
          type({
            'attribute_key?': type('string').describe('filter attribute name'),
            'filter_operator?': type(
              "'equal_to' | 'not_equal_to' | 'contains' | 'does_not_contain'",
            ).describe('filter operator name'),
            'values?': type('string[]').describe('array of the attribute values to filter'),
            'timezone?': type('string').describe(
              'IANA timezone for created_at and last_activity_at date comparisons, including days_before. Omit to retain UTC behavior. Date-only custom attributes are not converted.',
            ),
            'query_operator?': type("'AND' | 'OR'").describe('query operator name'),
          }),
        ).array(),
      }),
    )
    .output(ContactsListResponseSchema),
  postApiV1AccountsAccountIdContactsIdContactInboxes: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/contacts/{id}/contact_inboxes',
      tags: ['Contacts'],
      summary: 'Create contact inbox',
      description: 'Create a contact inbox record for an inbox',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        inbox_id: type('number').describe('The ID of the inbox'),
        'source_id?': type('string').describe('Contact Inbox Source Id'),
      }),
    )
    .output(ContactInboxesSchema),
  getApiV1AccountsAccountIdContactsIdContactableInboxes: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/contacts/{id}/contactable_inboxes',
      tags: ['Contacts'],
      summary: 'Get Contactable Inboxes',
      description: 'Get List of contactable Inboxes',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(ContactableInboxesResponseSchema),
  postApiV1AccountsAccountIdDataExports: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/data_exports',
      tags: ['Contacts'],
      summary: 'Create Contact Export',
      description:
        'Create a tracked CSV export of contacts and queue it for background processing.\nRequires an administrator or a user with the `contact_manage` permission.\n\nSend export options only in the JSON request body. Query-string parameters are\nignored: they neither supply options nor override body values. An empty body\nuses the default columns and exports all resolved contacts in the account.\nUnknown body options and invalid option values return 422 without creating\nan export or queuing a job.\n',
      successDescription:
        'Export created and queued. The CSV becomes downloadable after processing completes.',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'column_names?': type('string[]').describe(
          'Contact column names to export. Omitted or empty uses the default columns.',
        ),
        'payload?': type(
          type({
            attribute_key: 'string',
            'attribute_model?': 'string | null',
            filter_operator: 'string',
            'query_operator?': 'string | null',
            'custom_attribute_type?': 'string | null',
            values: type('string | number | boolean')
              .array()
              .describe(
                'Values must match the selected attribute and operator; text attributes require strings.',
              ),
            'timezone?': type('string').describe(
              'IANA timezone for date filters. Omit to use UTC.',
            ),
            '+': 'reject',
          }),
        )
          .array()
          .describe(
            'Contact filters, using the same format as POST /contacts/filter. A non-empty payload takes precedence over label.',
          ),
        'label?': type('string').describe(
          'An existing account label to select contacts when payload is absent or empty. Empty selects all resolved contacts.',
        ),
        'scope_name?': type('string').describe(
          'Display name for the selection. Does not filter contacts.',
        ),
      }),
    )
    .output(
      type({
        id: 'number.integer',
        name: 'string',
        data_type: "'contacts'",
        status: "'pending' | 'processing' | 'completed' | 'failed'",
        export_options: type({}).describe(
          'Validated body options with default columns filled in and duplicate columns removed.',
        ),
        processed_records: 'number.integer',
        'total_records?': 'number.integer | null',
        'error_message?': 'string | null',
        'initiated_by?': type(
          type({ 'id?': 'number.integer', 'name?': 'string', 'email?': 'string' }),
        ).or('null'),
        'created_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'updated_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'started_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'completed_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'artifacts_expired_at?': type(
          type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ).or('null'),
        'stalled?': 'boolean',
        downloadable: 'boolean',
        'can_rerun?': 'boolean',
      }),
    ),
  postApiV1AccountsAccountIdActionsContactMerge: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/actions/contact_merge',
      tags: ['Contacts'],
      summary: 'Merge Contacts',
      description:
        'Merge two contacts into a single contact. The base contact remains and receives all\ndata from the mergee contact. After the merge, the mergee contact is permanently deleted.\n\nThis action is irreversible. All conversations, labels, and custom attributes from the\nmergee contact will be moved to the base contact.\n',
      successDescription: 'Contacts merged successfully',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        base_contact_id: type('number.integer').describe(
          'ID of the contact that will remain after the merge and receive all data',
        ),
        mergee_contact_id: type('number.integer').describe(
          'ID of the contact that will be merged into the base contact and deleted',
        ),
      }),
    )
    .output(ContactBaseSchema),
  getApiV1AccountsAccountIdAutomationRules: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/automation_rules',
      tags: ['Automation Rule'],
      summary: 'List all automation rules in an account',
      description: 'Get details of automation rules in an Account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AutomationRuleSchema),
  postApiV1AccountsAccountIdAutomationRules: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/automation_rules',
      tags: ['Automation Rule'],
      summary: 'Add a new automation rule',
      description: 'Add a new automation rule to account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string').describe('Rule name'),
        'description?': type('string').describe('The description about the automation and actions'),
        'event_name?': type(
          "'conversation_created' | 'conversation_updated' | 'conversation_resolved' | 'message_created'",
        ).describe('The event when you want to execute the automation actions'),
        'active?': type('boolean').describe('Enable/disable automation rule'),
        'actions?': type(type({}))
          .array()
          .describe(
            'Array of actions which you want to perform when condition matches, e.g add label support if message contains content help.',
          ),
        'conditions?': type(type({}))
          .array()
          .describe(
            'Array of conditions on which conversation filter would work, e.g message content contains text help.',
          ),
      }),
    )
    .output(AutomationRuleSchema),
  getApiV1AccountsAccountIdAutomationRulesId: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/automation_rules/{id}',
      tags: ['Automation Rule'],
      summary: 'Get a automation rule details',
      description: 'Get the details of a automation rule in the account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(AutomationRuleSchema),
  deleteApiV1AccountsAccountIdAutomationRulesId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/accounts/{account_id}/automation_rules/{id}',
      tags: ['Automation Rule'],
      summary: 'Remove a automation rule from account',
      description: 'Remove a automation rule from account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchApiV1AccountsAccountIdAutomationRulesId: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/accounts/{account_id}/automation_rules/{id}',
      tags: ['Automation Rule'],
      summary: 'Update automation rule in Account',
      description: 'Update a automation rule in account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string').describe('Rule name'),
        'description?': type('string').describe('The description about the automation and actions'),
        'event_name?': type(
          "'conversation_created' | 'conversation_updated' | 'conversation_resolved' | 'message_created'",
        ).describe('The event when you want to execute the automation actions'),
        'active?': type('boolean').describe('Enable/disable automation rule'),
        'actions?': type(type({}))
          .array()
          .describe(
            'Array of actions which you want to perform when condition matches, e.g add label support if message contains content help.',
          ),
        'conditions?': type(type({}))
          .array()
          .describe(
            'Array of conditions on which conversation filter would work, e.g message content contains text help.',
          ),
      }),
    )
    .output(AutomationRuleSchema),
  getApiV1AccountsAccountIdPortals: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/portals',
      tags: ['Help Center'],
      summary: 'List all portals in an account',
      description: 'Get details of portals in an Account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(PortalSchema),
  postApiV1AccountsAccountIdPortals: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/portals',
      tags: ['Help Center'],
      summary: 'Add a new portal',
      description: 'Add a new portal to account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'color?': type('string').describe('Header color for help-center in hex format'),
        'custom_domain?': type('string').describe('Custom domain to display help center.'),
        'header_text?': type('string').describe('Help center header'),
        'homepage_link?': type('string').describe('link to main dashboard'),
        'name?': type('string').describe('Name for the portal'),
        'page_title?': type('string').describe('Page title for the portal'),
        'slug?': type('string').describe('Slug for the portal to display in link'),
        'archived?': type('boolean').describe('Status to check if portal is live'),
        'config?': type({}).describe('Configuration about supporting locales'),
      }),
    )
    .output(PortalSchema),
  getApiV1AccountsAccountIdPortalsPortalSlug: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/portals/{portal_slug}',
      tags: ['Help Center'],
      summary: 'Get a portal details',
      description: 'Get the details of a portal in the account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        portal_slug: type('string'),
      }),
    )
    .output(PortalItemSchema),
  patchApiV1AccountsAccountIdPortalsPortalSlug: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/accounts/{account_id}/portals/{portal_slug}',
      tags: ['Help Center'],
      summary: 'Update a portal',
      description: 'Update a portal to account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        portal_slug: type('string'),
        'color?': type('string').describe('Header color for help-center in hex format'),
        'custom_domain?': type('string').describe('Custom domain to display help center.'),
        'header_text?': type('string').describe('Help center header'),
        'homepage_link?': type('string').describe('link to main dashboard'),
        'name?': type('string').describe('Name for the portal'),
        'page_title?': type('string').describe('Page title for the portal'),
        'slug?': type('string').describe('Slug for the portal to display in link'),
        'archived?': type('boolean').describe('Status to check if portal is live'),
        'config?': type({}).describe('Configuration about supporting locales'),
      }),
    )
    .output(PortalSingleSchema),
  postApiV1AccountsAccountIdPortalsPortalSlugCategories: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/portals/{portal_slug}/categories',
      tags: ['Help Center'],
      summary: 'Add a new category',
      description: 'Add a new category to portal',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        portal_slug: type('string'),
        'name?': type('string').describe('The name of the category'),
        'description?': type('string').describe('A description for the category'),
        'position?': type('number.integer').describe(
          'Category position in the portal list to sort',
        ),
        'slug?': type('string').describe('The category slug used in the URL'),
        'locale?': type('string').describe('The locale of the category'),
        'icon?': type('string').describe('The icon of the category as a string (emoji)'),
        'parent_category_id?': type('number.integer').describe(
          'To define parent category, e.g product documentation has multiple level features in sales category or in engineering category.',
        ),
        'associated_category_id?': type('number.integer').describe(
          'To associate similar categories to each other, e.g same category of product documentation in different languages',
        ),
      }),
    )
    .output(CategorySchema),
  postApiV1AccountsAccountIdPortalsPortalSlugArticles: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/portals/{portal_slug}/articles',
      tags: ['Help Center'],
      summary: 'Add a new article',
      description: 'Add a new article to portal',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        portal_slug: type('string'),
        'title?': type('string').describe('The title of the article'),
        'slug?': type('string').describe('The slug of the article'),
        'position?': type('number.integer').describe('article position in category'),
        'content?': type('string').describe('The text content.'),
        'description?': type('string').describe('The description of the article'),
        'category_id?': type('number.integer').describe('The category id of the article'),
        'author_id?': type('number.integer').describe('The author agent id of the article'),
        'associated_article_id?': type('number.integer').describe(
          'To associate similar articles to each other, e.g to provide the link for the reference.',
        ),
        'status?': type('number.integer').describe(
          'The status of the article. 0 for draft, 1 for published, 2 for archived',
        ),
        'locale?': type('string').describe('The locale of the article'),
        'meta?': type({}).describe('Use for search'),
      }),
    )
    .output(ArticleSchema),
  getApiV1AccountsAccountIdConversationsMeta: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/conversations/meta',
      tags: ['Conversations'],
      summary: 'Get Conversation Counts',
      description: 'Get open, unassigned and all Conversation counts',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': type("'all' | 'open' | 'resolved' | 'pending' | 'snoozed'"),
        'q?': type('string'),
        'inbox_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'team_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'labels?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      }),
    )
    .output(
      type({
        'meta?': type({
          'mine_count?': 'number',
          'unassigned_count?': 'number',
          'assigned_count?': 'number',
          'all_count?': 'number',
        }),
      }),
    ),
  getApiV1AccountsAccountIdConversations: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/conversations',
      tags: ['Conversations'],
      summary: 'Conversations List',
      description: 'List all the conversations with pagination',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'assignee_type?': type("'me' | 'unassigned' | 'all' | 'assigned'"),
        'status?': type("'all' | 'open' | 'resolved' | 'pending' | 'snoozed'"),
        'sort_by?': type(
          "'last_activity_at_asc' | 'last_activity_at_desc' | 'last_message_at_desc' | 'last_message_at_asc' | 'created_at_asc' | 'created_at_desc' | 'priority_asc' | 'priority_desc' | 'waiting_since_asc' | 'waiting_since_desc' | 'priority_desc_created_at_asc' | 'unread'",
        ),
        'q?': type('string'),
        'inbox_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'team_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'labels?': type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ConversationListSchema),
  postApiV1AccountsAccountIdConversations: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/conversations',
      tags: ['Conversations'],
      summary: 'Create New Conversation',
      description:
        'Creating a conversation in chatwoot requires a source id. \n\n Learn more about source_id: https://www.chatwoot.com/hc/user-guide/articles/1677839703-how-to-create-an-api-channel-inbox#send-messages-to-the-api-channel',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        source_id: type('string').describe('Conversation source id'),
        'inbox_id?': type('number.integer').describe(
          'Id of inbox in which the conversation is created <br/> Allowed Inbox Types: Website, Phone, Api, Email',
        ),
        'contact_id?': type('number.integer').describe(
          'Contact Id for which conversation is created',
        ),
        'additional_attributes?': type({}).describe(
          'Lets you specify attributes like browser information',
        ),
        'custom_attributes?': type({}).describe(
          'The object to save custom attributes for conversation, accepts custom attributes key and value',
        ),
        'status?': type("'open' | 'resolved' | 'pending'").describe(
          "Specify the conversation whether it's pending, open, closed",
        ),
        'assignee_id?': type('number.integer').describe(
          'Agent Id for assigning a conversation to an agent',
        ),
        'team_id?': type('number.integer').describe(
          'Team Id for assigning a conversation to a team\\',
        ),
        'snoozed_until?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ).describe('Snoozed until date time'),
        'message?': type({
          content: type('string').describe('The content of the message'),
          'template_params?': type({
            'name?': type('string').describe('Name of the template'),
            'category?': type('string').describe('Category of the template'),
            'language?': type('string').describe('Language of the template'),
            'processed_params?': type({}).describe(
              'The processed param values for template variables in template',
            ),
          }).describe('The template params for the message in case of whatsapp Channel'),
        }).describe('The initial message to be sent to the conversation'),
      }),
    )
    .output(
      type({
        'id?': type('number').describe('ID of the conversation'),
        'account_id?': type('number').describe('Account Id'),
        'inbox_id?': type('number').describe('ID of the inbox'),
      }),
    ),
  postApiV1AccountsAccountIdConversationsFilter: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/conversations/filter',
      tags: ['Conversations'],
      summary: 'Conversations Filter',
      description: 'Filter conversations with custom filter options and pagination',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'sort_by?': type(
          "'last_activity_at_asc' | 'last_activity_at_desc' | 'last_message_at_desc' | 'last_message_at_asc' | 'created_at_asc' | 'created_at_desc' | 'priority_asc' | 'priority_desc' | 'waiting_since_asc' | 'waiting_since_desc' | 'priority_desc_created_at_asc' | 'unread'",
        ),
        'payload?': type(
          type({
            'attribute_key?': type('string').describe('filter attribute name'),
            'filter_operator?': type(
              "'equal_to' | 'not_equal_to' | 'contains' | 'does_not_contain'",
            ).describe('filter operator name'),
            'values?': type('string[]').describe('array of the attribute values to filter'),
            'timezone?': type('string').describe(
              'IANA timezone for created_at and last_activity_at date comparisons, including days_before. Omit to retain UTC behavior. Date-only custom attributes are not converted.',
            ),
            'query_operator?': type("'AND' | 'OR'").describe('query operator name'),
          }),
        ).array(),
      }),
    )
    .output(ConversationListSchema),
  getApiV1AccountsAccountIdConversationsConversationId: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/conversations/{conversation_id}',
      tags: ['Conversations'],
      summary: 'Conversation Details',
      description: 'Get all details regarding a conversation with all messages in the conversation',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ConversationShowSchema),
  patchApiV1AccountsAccountIdConversationsConversationId: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/accounts/{account_id}/conversations/{conversation_id}',
      tags: ['Conversations'],
      summary: 'Update Conversation',
      description: 'Update Conversation Attributes',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'priority?': type("'urgent' | 'high' | 'medium' | 'low' | null").describe(
          'The priority of the conversation. Set to null to clear the priority.',
        ),
        'sla_policy_id?': type('number').describe(
          'The ID of the SLA policy (Available only in Enterprise edition)',
        ),
      }),
    )
    .output(ConversationSchema),
  postApiV1AccountsAccountIdConversationsConversationIdToggleStatus: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/conversations/{conversation_id}/toggle_status',
      tags: ['Conversations'],
      summary: 'Toggle Status',
      description:
        'Toggle the status of a conversation. Pass `status` to explicitly set the\nconversation state. Use `snoozed` along with `snoozed_until` to snooze a\nconversation until a specific time. If `snoozed_until` is omitted, the\nconversation is snoozed until the next reply from the contact. Regardless\nof the value provided, snoozed conversations always reopen on the next\nreply from the contact.',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        status: type("'open' | 'resolved' | 'pending' | 'snoozed'").describe(
          'The status of the conversation',
        ),
        'snoozed_until?': type('number').describe(
          'When status is `snoozed`, schedule the reopen time as a Unix timestamp in seconds. If not provided, the conversation is snoozed until the next customer reply. The conversation always reopens when the customer replies.',
        ),
      }),
    )
    .output(
      type({
        'meta?': type({}),
        'payload?': type({
          'success?': 'boolean',
          'current_status?': "'open' | 'resolved' | 'pending' | 'snoozed'",
          'conversation_id?': 'number',
        }),
      }),
    ),
  postApiV1AccountsAccountIdConversationsConversationIdTogglePriority: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/conversations/{conversation_id}/toggle_priority',
      tags: ['Conversations'],
      summary: 'Toggle Priority',
      description: 'Toggles the priority of conversation',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'priority?': type("'urgent' | 'high' | 'medium' | 'low' | null").describe(
          'The priority of the conversation. Omit or set to null to clear the priority.',
        ),
      }),
    ),
  postApiV1AccountsAccountIdConversationsConversationIdToggleTypingStatus: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/conversations/{conversation_id}/toggle_typing_status',
      tags: ['Conversations'],
      summary: 'Toggle Typing Status',
      description: 'Toggles the typing status for a conversation.',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        typing_status: type("'on' | 'off'").describe('Typing status to set.'),
        'is_private?': type('boolean').describe('Whether the typing event is for private notes.'),
      }),
    ),
  postApiV1AccountsAccountIdConversationsConversationIdUpdateLastSeen: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/conversations/{conversation_id}/update_last_seen',
      tags: ['Conversations'],
      summary: 'Update Last Seen',
      description:
        'Updates the last seen of the conversation so that conversations will have the bubbles in the agents screen',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ConversationShowSchema),
  postApiV1AccountsAccountIdConversationsConversationIdCustomAttributes: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/conversations/{conversation_id}/custom_attributes',
      tags: ['Conversations'],
      summary: 'Update Custom Attributes',
      description: 'Updates the custom attributes of a conversation',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        custom_attributes: type({}).describe(
          'The custom attributes to be set for the conversation',
        ),
        'merge?': type('boolean').describe(
          'When true, only the keys sent in `custom_attributes` are updated and the remaining keys are kept intact. When false (default), the whole custom attributes hash is replaced. Use the destroy_custom_attributes endpoint to remove keys.',
        ),
      }),
    )
    .output(
      type({
        'custom_attributes?': type({}).describe('The custom attributes of the conversation'),
      }),
    ),
  postApiV1AccountsAccountIdConversationsConversationIdDestroyCustomAttributes: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/conversations/{conversation_id}/destroy_custom_attributes',
      tags: ['Conversations'],
      summary: 'Destroy Custom Attributes',
      description: 'Removes the given custom attribute keys from a conversation',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        custom_attributes: type('string[]').describe(
          'The list of custom attribute keys to remove from the conversation',
        ),
      }),
    )
    .output(
      type({
        'custom_attributes?': type({}).describe(
          'The remaining custom attributes of the conversation',
        ),
      }),
    ),
  postApiV1AccountsAccountIdConversationsConversationIdAssignments: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/conversations/{conversation_id}/assignments',
      tags: ['Conversation Assignments'],
      summary: 'Assign Conversation',
      description: 'Assign a conversation to an agent or a team',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'assignee_id?': type('number').describe('Id of the assignee user'),
        'team_id?': type('number').describe(
          'Id of the team. If the assignee_id is present, this param would be ignored',
        ),
      }),
    )
    .output(UserSchema),
  getApiV1AccountsAccountIdConversationsConversationIdLabels: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/conversations/{conversation_id}/labels',
      tags: ['Conversations'],
      summary: 'List Labels',
      description: 'Lists all the labels of a conversation',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(ConversationLabelsSchema),
  postApiV1AccountsAccountIdConversationsConversationIdLabels: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/conversations/{conversation_id}/labels',
      tags: ['Conversations'],
      summary: 'Add Labels',
      description:
        'Add labels to a conversation. Note that this API would overwrite the existing list of labels associated to the conversation.',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        labels: type('string[]').describe('Array of labels (comma-separated strings)'),
      }),
    )
    .output(ConversationLabelsSchema),
  getApiV1AccountsAccountIdConversationsConversationIdReportingEvents: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/conversations/{conversation_id}/reporting_events',
      tags: ['Conversations'],
      summary: 'Conversation Reporting Events',
      description:
        'Get reporting events for a specific conversation. This endpoint returns events such as first response time, resolution time, and other metrics for the conversation, sorted by creation time in ascending order.',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type(ReportingEventSchema).array().describe('Array of reporting events for the conversation'),
    ),
  getApiV1AccountsAccountIdBrandedEmailLayout: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/branded_email_layout',
      tags: ['Inboxes'],
      summary: 'Get account branded email layout',
      description:
        'Get the account-scoped Liquid HTML layout used as the fallback for branded email replies.',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(BrandedEmailLayoutSchema),
  patchApiV1AccountsAccountIdBrandedEmailLayout: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/accounts/{account_id}/branded_email_layout',
      tags: ['Inboxes'],
      summary: 'Update account branded email layout',
      description:
        'Update or clear the account-scoped Liquid HTML layout used as the fallback for branded email replies.',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'branded_email_layout?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'),
          ),
        )
          .or('null')
          .describe(
            'Account-scoped Liquid HTML layout for branded email replies. Maximum length is 262,144 characters. Blank or null removes the account override.',
          ),
      }),
    )
    .output(BrandedEmailLayoutSchema),
  getApiV1AccountsAccountIdInboxes: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/inboxes',
      tags: ['Inboxes'],
      summary: 'List all inboxes',
      description: 'List all inboxes available in the current account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'payload?': type(InboxSchema).array().describe('Array of inboxes') })),
  postApiV1AccountsAccountIdInboxes: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/inboxes',
      tags: ['Inboxes'],
      summary: 'Create an inbox',
      description: 'You can create more than one website inbox in each account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string').describe('The name of the inbox.'),
        'avatar?': type('File').describe('Image file for avatar.'),
        'greeting_enabled?': type('boolean').describe('Enable greeting message.'),
        'greeting_message?': type('string').describe(
          'Greeting message to send when greeting messages are enabled.',
        ),
        'enable_email_collect?': type('boolean').describe(
          'Enable email collection.\n\nAvailable for: `Website`\n',
        ),
        'csat_survey_enabled?': type('boolean').describe('Enable CSAT survey.'),
        'csat_config?': type({
          'response_window_days?': type('number.integer >= 1').describe(
            'Number of elapsed days after the survey is sent during which responses and changes are accepted. Applies to outstanding surveys too.',
          ),
          'display_type?': type("'emoji' | 'star'").describe('Display style for the CSAT survey.'),
          'message?': type('string').describe('Message shown with the CSAT survey.'),
          'button_text?': type('string').describe('Text shown on the CSAT survey button.'),
          'language?': type('string').describe('Language code for the CSAT survey.'),
          'survey_rules?': type({ 'operator?': 'string', 'values?': 'string[]' }).describe(
            'Rules that decide when to show the CSAT survey.',
          ),
        }).describe('CSAT survey configuration.'),
        'enable_auto_assignment?': type('boolean').describe('Enable Auto Assignment.'),
        'working_hours_enabled?': type('boolean').describe('Enable working hours.'),
        'out_of_office_message?': type('string').describe(
          'Out of office message to send outside working hours.',
        ),
        'timezone?': type('string').describe('Timezone of the inbox.'),
        'allow_messages_after_resolved?': type('boolean').describe(
          'Allow messages after conversation is resolved.\n\nAvailable for: `Website`\n',
        ),
        'lock_to_single_conversation?': type('boolean').describe(
          'Lock contact messages to a single active conversation.\n\nAvailable for: `API` `LINE` `Telegram` `WhatsApp` `SMS`\n',
        ),
        'portal_id?': type('number.integer').describe(
          'Id of the help center portal to attach to the inbox.',
        ),
        'sender_name_type?': type("'friendly' | 'professional'").describe(
          'Sender name type for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
        ),
        'business_name?': type('string').describe(
          'Business name for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
        ),
        'channel?': type(
          type(
            type(
              type(
                type(
                  type(
                    type(InboxCreateWebWidgetChannelPayloadSchema).and({ type: "'web_widget'" }),
                  ).or(type(InboxCreateApiChannelPayloadSchema).and({ type: "'api'" })),
                ).or(type(InboxCreateEmailChannelPayloadSchema).and({ type: "'email'" })),
              ).or(type(InboxCreateLineChannelPayloadSchema).and({ type: "'line'" })),
            ).or(type(InboxCreateTelegramChannelPayloadSchema).and({ type: "'telegram'" })),
          ).or(type(InboxCreateWhatsappChannelPayloadSchema).and({ type: "'whatsapp'" })),
        ).or(type(InboxCreateSmsChannelPayloadSchema).and({ type: "'sms'" })),
      }),
    )
    .output(InboxSchema),
  getApiV1AccountsAccountIdInboxesId: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/inboxes/{id}',
      tags: ['Inboxes'],
      summary: 'Get an inbox',
      description: 'Get an inbox available in the current account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(InboxSchema),
  patchApiV1AccountsAccountIdInboxesId: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/accounts/{account_id}/inboxes/{id}',
      tags: ['Inboxes'],
      summary: 'Update Inbox',
      description: 'Update an existing inbox',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'name?': type('string').describe('The name of the inbox.'),
        'avatar?': type('File').describe('Image file for avatar.'),
        'greeting_enabled?': type('boolean').describe('Enable greeting message.'),
        'greeting_message?': type('string').describe(
          'Greeting message to send when greeting messages are enabled.',
        ),
        'enable_email_collect?': type('boolean').describe(
          'Enable email collection.\n\nAvailable for: `Website`\n',
        ),
        'csat_survey_enabled?': type('boolean').describe('Enable CSAT survey.'),
        'csat_config?': type({
          'response_window_days?': type('number.integer >= 1').describe(
            'Number of elapsed days after the survey is sent during which responses and changes are accepted. Applies to outstanding surveys too.',
          ),
          'display_type?': type("'emoji' | 'star'").describe('Display style for the CSAT survey.'),
          'message?': type('string').describe('Message shown with the CSAT survey.'),
          'button_text?': type('string').describe('Text shown on the CSAT survey button.'),
          'language?': type('string').describe('Language code for the CSAT survey.'),
          'survey_rules?': type({ 'operator?': 'string', 'values?': 'string[]' }).describe(
            'Rules that decide when to show the CSAT survey.',
          ),
        }).describe('CSAT survey configuration.'),
        'enable_auto_assignment?': type('boolean').describe('Enable Auto Assignment.'),
        'working_hours_enabled?': type('boolean').describe('Enable working hours.'),
        'out_of_office_message?': type('string').describe(
          'Out of office message to send outside working hours.',
        ),
        'timezone?': type('string').describe('Timezone of the inbox.'),
        'allow_messages_after_resolved?': type('boolean').describe(
          'Allow messages after conversation is resolved.\n\nAvailable for: `Website`\n',
        ),
        'lock_to_single_conversation?': type('boolean').describe(
          'Lock contact messages to a single active conversation.\n\nAvailable for: `API` `LINE` `Telegram` `WhatsApp` `SMS`\n',
        ),
        'portal_id?': type('number.integer').describe(
          'Id of the help center portal to attach to the inbox.',
        ),
        'sender_name_type?': type("'friendly' | 'professional'").describe(
          'Sender name type for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
        ),
        'business_name?': type('string').describe(
          'Business name for outbound email replies.\n\nAvailable for: `Website` `Email`\n',
        ),
        'branded_email_layout?': type(
          type('string').narrow(
            (data, ctx) => [...data].length <= 262144 || ctx.mustBe('at most 262144 characters'),
          ),
        )
          .or('null')
          .describe(
            'Liquid HTML layout for outbound email replies. Must include `{{ content_for_layout }}` and be 262,144 characters or shorter.\n\nAvailable for: `Email`\n',
          ),
        'channel?': type(
          type(
            type(
              type(
                type(
                  type(InboxUpdateWebWidgetChannelPayloadSchema).or(
                    InboxUpdateApiChannelPayloadSchema,
                  ),
                ).or(InboxUpdateEmailChannelPayloadSchema),
              ).or(InboxUpdateLineChannelPayloadSchema),
            ).or(InboxUpdateTelegramChannelPayloadSchema),
          ).or(InboxUpdateWhatsappChannelPayloadSchema),
        ).or(InboxUpdateSmsChannelPayloadSchema),
      }),
    )
    .output(InboxSchema),
  getApiV1AccountsAccountIdInboxesIdMessageTemplates: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/inboxes/{id}/message_templates',
      tags: ['Inboxes'],
      summary: 'List WhatsApp message templates',
      description:
        'List the cached message templates available for a native or Twilio WhatsApp inbox',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'name?': type('string'),
      }),
    )
    .output(
      type({
        'payload?': type('unknown[]').describe(
          'Native or Twilio WhatsApp message templates available for the inbox',
        ),
        'meta?': type({
          'last_sync_attempt_at?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          )
            .or('null')
            .describe('Time when template synchronization was last attempted'),
        }),
      }),
    ),
  getApiV1AccountsAccountIdInboxesIdAgentBot: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/inboxes/{id}/agent_bot',
      tags: ['Inboxes'],
      summary: 'Show Inbox Agent Bot',
      description: 'See if an agent bot is associated to the Inbox',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(AgentBotSchema),
  postApiV1AccountsAccountIdInboxesIdSetAgentBot: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/inboxes/{id}/set_agent_bot',
      tags: ['Inboxes'],
      summary: 'Add or remove agent bot',
      description:
        'To add an agent bot pass agent_bot id, to remove agent bot from an inbox pass null',
      successStatus: 204,
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        agent_bot: type('number').describe('Agent bot ID'),
      }),
    ),
  getApiV1AccountsAccountIdInboxMembersInboxId: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/inbox_members/{inbox_id}',
      tags: ['Inboxes'],
      summary: 'List Agents in Inbox',
      description: 'Get Details of Agents in an Inbox',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        inbox_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'payload?': type(AgentSchema).array().describe('Array of all active agents') })),
  postApiV1AccountsAccountIdInboxMembers: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/inbox_members',
      tags: ['Inboxes'],
      summary: 'Add a New Agent',
      description: 'Add a new Agent to Inbox',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        inbox_id: type('number.integer').describe('The ID of the inbox'),
        user_ids: type('number.integer[]').describe('IDs of users to be added to the inbox'),
      }),
    )
    .output(type({ 'payload?': type(AgentSchema).array().describe('Array of all active agents') })),
  deleteApiV1AccountsAccountIdInboxMembers: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/accounts/{account_id}/inbox_members',
      tags: ['Inboxes'],
      summary: 'Remove an Agent from Inbox',
      description: 'Remove an Agent from Inbox',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        inbox_id: type('string').describe('The ID of the inbox'),
        user_ids: type('number.integer[]').describe('IDs of users to be deleted from the inbox'),
      }),
    ),
  patchApiV1AccountsAccountIdInboxMembers: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/accounts/{account_id}/inbox_members',
      tags: ['Inboxes'],
      summary: 'Update Agents in Inbox',
      description: 'All agents except the one passed in params will be removed',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        inbox_id: type('string').describe('The ID of the inbox'),
        user_ids: type('number.integer[]').describe('IDs of users to be added to the inbox'),
      }),
    )
    .output(type({ 'payload?': type(AgentSchema).array().describe('Array of all active agents') })),
  getApiV1AccountsAccountIdLabels: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/labels',
      tags: ['Labels'],
      summary: 'List all labels',
      description: 'List all labels available in the current account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type({ 'payload?': type(LabelSchema).array().describe('Array of labels') })),
  postApiV1AccountsAccountIdLabels: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/labels',
      tags: ['Labels'],
      summary: 'Create a label',
      description: 'Create a label in the account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'title?': type('string').describe('The label title'),
        'description?': type('string').describe('A short description for the label'),
        'color?': type('string').describe('Hex color code for the label'),
        'show_on_sidebar?': type('boolean').describe(
          'Whether the label should appear in the sidebar',
        ),
      }),
    )
    .output(LabelSchema),
  getApiV1AccountsAccountIdLabelsId: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/labels/{id}',
      tags: ['Labels'],
      summary: 'Get a label',
      description: 'Get the details of a label in the account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(LabelSchema),
  deleteApiV1AccountsAccountIdLabelsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/accounts/{account_id}/labels/{id}',
      tags: ['Labels'],
      summary: 'Delete a label',
      description: 'Delete a label from the account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    ),
  patchApiV1AccountsAccountIdLabelsId: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/accounts/{account_id}/labels/{id}',
      tags: ['Labels'],
      summary: 'Update a label',
      description: "Update a label's attributes",
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'title?': type('string').describe('The label title'),
        'description?': type('string').describe('A short description for the label'),
        'color?': type('string').describe('Hex color code for the label'),
        'show_on_sidebar?': type('boolean').describe(
          'Whether the label should appear in the sidebar',
        ),
      }),
    )
    .output(LabelSchema),
  getApiV1AccountsAccountIdConversationsConversationIdMessages: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/conversations/{conversation_id}/messages',
      tags: ['Messages'],
      summary: 'Get messages',
      description: 'List all messages of a conversation',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'after?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'before?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'meta?': type({
          'labels?': 'string[]',
          'additional_attributes?': type({}),
          'contact?': ContactSchema,
          'assignee?': AgentSchema,
          'agent_last_seen_at?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
          'assignee_last_seen_at?': type(
            type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ).or('null'),
        }),
        'payload?': type(MessageSchema).array().describe('Array of messages'),
      }),
    ),
  postApiV1AccountsAccountIdConversationsConversationIdMessages: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/conversations/{conversation_id}/messages',
      tags: ['Messages'],
      summary: 'Create New Message',
      description:
        'Create a new message in the conversation.\n\nUse `application/json` for text messages and `multipart/form-data` when the\nmessage includes file attachments.\n\n### Multipart attachment request\n\nSend files with the `attachments[]` form field. `curl -F` sets the\n`multipart/form-data` content type and boundary automatically.\n\n```bash\ncurl -X POST "https://app.chatwoot.com/api/v1/accounts/{account_id}/conversations/{conversation_id}/messages" \\\n  -H "Authorization: Bearer <your-api-token>" \\\n  -F "content=Here is the screenshot" \\\n  -F "message_type=outgoing" \\\n  -F "private=false" \\\n  -F "attachments[]=@/path/to/screenshot.png"\n```\n\n### Replying to a message\n\nSet `content_attributes.in_reply_to` to a Chatwoot message ID in this conversation,\nor `content_attributes.in_reply_to_external_id` to its `source_id`.\nChatwoot resolves the other reference and displays the quoted message.\n\n```json\n{\n  "content": "Yes, that one is in stock",\n  "content_attributes": {\n    "in_reply_to_external_id": "external-message-123"\n  }\n}\n```\n\n## WhatsApp Template Messages\n\nFor WhatsApp channels, you can send structured template messages using the `template_params` field. \nTemplates must be pre-approved in WhatsApp Business Manager.\n\nBy default, `content` is treated as the already-rendered transcript text for\ncompatibility with existing API and mobile clients. To submit the original\ntemplate body instead, set `template_params.content_mode` to `raw_template`;\nChatwoot will substitute `processed_params.body` before saving the transcript.\n\n### Example Templates\n\n**Text with Image Header:**\n```json\n{\n  "content": "Hi your order 121212 is confirmed. Please wait for further updates",\n  "template_params": {\n    "name": "order_confirmation",\n    "category": "MARKETING",\n    "language": "en",\n    "processed_params": {\n      "body": {\n        "1": "121212"\n      },\n      "header": {\n        "media_url": "https://picsum.photos/200/300",\n        "media_type": "image"\n      }\n    }\n  }\n}\n```\n\n**Text with Copy Code Button:**\n```json\n{\n  "content": "Special offer! Get 30% off your next purchase. Use the code below",\n  "template_params": {\n    "name": "discount_coupon",\n    "category": "MARKETING",\n    "language": "en",\n    "processed_params": {\n      "body": {\n        "discount_percentage": "30"\n      },\n      "buttons": [{\n        "type": "copy_code",\n        "parameter": "SAVE20"\n      }]\n    }\n  }\n}\n```\n',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        content: type('string').describe('The content of the message'),
        'message_type?': type("'outgoing' | 'incoming'").describe('The type of the message'),
        'private?': type('boolean').describe('Flag to identify if it is a private note'),
        'content_type?': type(
          "'text' | 'input_email' | 'cards' | 'input_select' | 'form' | 'article'",
        ).describe('Content type of the message'),
        'content_attributes?': type({}).describe(
          'Attributes based on the content type. For `input_select`, provide an `items` array with\n`title`, `value`, and optional `description`. WhatsApp list messages use `description`\nas the row subtitle when present.\n\nFor replies, set `in_reply_to` to a Chatwoot message ID in this conversation,\nor `in_reply_to_external_id` to its `source_id`.\n',
        ),
        'source_id?': type('string').describe(
          'External message ID, returned as `source_id`. Use it with\n`content_attributes.in_reply_to_external_id` to reference this message in a reply.\n',
        ),
        'sender_type?': type("'AgentBot'").describe(
          'Use `AgentBot` with `sender_id` to send an outgoing message as that bot.\n',
        ),
        'sender_id?': type('number.integer').describe(
          'Agent bot ID when `sender_type` is `AgentBot`.',
        ),
        'echo_id?': type('string').describe(
          'Client-generated ID returned in the response and real-time event to match an optimistic message.\n',
        ),
        'campaign_id?': type('number.integer').describe(
          'The campaign id to which the message belongs',
        ),
        'template_params?': type({
          name: type('string').describe(
            'Name of the WhatsApp template (must be approved in WhatsApp Business Manager)',
          ),
          category: type(
            "'UTILITY' | 'MARKETING' | 'SHIPPING_UPDATE' | 'TICKET_UPDATE' | 'ISSUE_RESOLUTION'",
          ).describe('Category of the template'),
          language: type('string').describe('Language code of the template (BCP 47 format)'),
          'content_mode?': type("'raw_template' | 'rendered'").describe(
            'Format of the top-level `content` field. Existing clients may send rendered\ncontent or omit this field. Set this to `raw_template` only when `content`\ncontains the original template body placeholders.\n',
          ),
          processed_params: type({
            'body?': type({ '[string]': 'string' }).describe(
              'Body component parameters with variable placeholders',
            ),
            'header?': type({
              'media_url?': type('string.url').describe(
                'Publicly accessible URL for IMAGE, VIDEO, or DOCUMENT headers',
              ),
              'media_type?': type("'image' | 'video' | 'document'").describe(
                'Type of media for the header',
              ),
            }).describe('Header component parameters for media templates'),
            'buttons?': type(
              type({
                'type?': type("'url' | 'copy_code'").describe('Type of button parameter'),
                'parameter?': type('string').describe('Dynamic parameter value for the button'),
              }),
            )
              .array()
              .describe('Button component parameters for interactive templates'),
          }).describe('Processed template parameters organized by component type'),
        }).describe('WhatsApp template parameters for sending structured messages'),
      }),
    )
    .output(type(GenericIdSchema).and(MessageSchema)),
  deleteApiV1AccountsAccountIdConversationsConversationIdMessagesMessageId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/accounts/{account_id}/conversations/{conversation_id}/messages/{message_id}',
      tags: ['Messages'],
      summary: 'Delete a message',
      description: "Delete a message and it's attachments from the conversation.",
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        message_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchApiV1AccountsAccountIdConversationsConversationIdMessagesMessageId: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/accounts/{account_id}/conversations/{conversation_id}/messages/{message_id}',
      tags: ['Messages'],
      summary: 'Update message status',
      description:
        "Updates the delivery status of a single message. Available only for messages in\nAPI channel inboxes, where your own system is responsible for delivering messages\nand reporting what happened. Use this to push `sent`, `delivered`, and `read`\nreceipts into Chatwoot, for example, to mark an agent's message as read when the\nend user views it in your client, so the agent sees the read indicator on the\nmessage.\n\nA message already marked `read` cannot be moved back to `delivered`. When\nreporting a failure, include `external_error` with the reason, which is shown to\nthe agent along with the failed indicator.\n",
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        message_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        status: type("'sent' | 'delivered' | 'read' | 'failed'").describe(
          'The new status of the message',
        ),
        'external_error?': type('string').describe(
          'Error description, stored only when status is failed',
        ),
      }),
    )
    .output(type(GenericIdSchema).and(MessageSchema)),
  getApiV1AccountsAccountIdIntegrationsApps: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/integrations/apps',
      tags: ['Integrations'],
      summary: 'List all the Integrations',
      description: 'Get the details of all Integrations available for the account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(
      type({
        'payload?': type(IntegrationsAppSchema).array().describe('Array of Integration apps'),
      }),
    ),
  postApiV1AccountsAccountIdIntegrationsHooks: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/integrations/hooks',
      tags: ['Integrations'],
      summary: 'Create an integration hook',
      description: 'Create an integration hook',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'app_id?': type('number.integer').describe(
          'The ID of app for which integration hook is being created',
        ),
        'inbox_id?': type('number.integer').describe('The inbox ID, if the hook is an inbox hook'),
        'status?': type('number.integer').describe(
          'The status of the integration (0 for inactive, 1 for active)',
        ),
        'settings?': type({}).describe('The settings required by the integration'),
      }),
    )
    .output(IntegrationsHookSchema),
  deleteApiV1AccountsAccountIdIntegrationsHooksHookId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/accounts/{account_id}/integrations/hooks/{hook_id}',
      tags: ['Integrations'],
      summary: 'Delete an Integration Hook',
      description: 'Delete an Integration Hook',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        hook_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchApiV1AccountsAccountIdIntegrationsHooksHookId: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/accounts/{account_id}/integrations/hooks/{hook_id}',
      tags: ['Integrations'],
      summary: 'Update an Integration Hook',
      description: 'Update an Integration Hook',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        hook_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'status?': type('number.integer').describe(
          'The status of the integration (0 for inactive, 1 for active)',
        ),
        'settings?': type({}).describe('The settings required by the integration'),
      }),
    )
    .output(IntegrationsHookSchema),
  getApiV1Profile: oc
    .route({
      method: 'GET',
      path: '/api/v1/profile',
      tags: ['Profile'],
      summary: 'Fetch user profile',
      description: 'Get the user profile details',
      successDescription: 'Success',
    })
    .output(UserSchema),
  putApiV1Profile: oc
    .route({
      method: 'PUT',
      path: '/api/v1/profile',
      tags: ['Profile'],
      summary: 'Update user profile',
      description: 'Update the user profile details',
      successDescription: 'Success',
    })
    .input(
      type({
        profile: type({
          'name?': 'string',
          'email?': 'string',
          'display_name?': 'string',
          'message_signature?': 'string',
          'phone_number?': 'string',
          'current_password?': 'string',
          'password?': 'string',
          'password_confirmation?': 'string',
          'ui_settings?': type({}),
        }),
      }),
    )
    .output(UserSchema),
  getApiV1AccountsAccountIdTeams: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/teams',
      tags: ['Teams'],
      summary: 'List all teams',
      description: 'List all teams available in the current account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(TeamSchema).array().describe('Array of teams')),
  postApiV1AccountsAccountIdTeams: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/teams',
      tags: ['Teams'],
      summary: 'Create a team',
      description: 'Create a team in the account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string').describe('The name of the team'),
        'description?': type('string').describe('The description of the team'),
        'allow_auto_assign?': type('boolean').describe(
          'If this setting is turned on, the system would automatically assign the conversation to an agent in the team while assigning the conversation to a team',
        ),
        'icon?': type('string').describe('An emoji or icon shown next to the team'),
        'icon_color?': type('string').describe('The color used for the team icon'),
      }),
    )
    .output(TeamSchema),
  getApiV1AccountsAccountIdTeamsTeamId: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/teams/{team_id}',
      tags: ['Teams'],
      summary: 'Get a team details',
      description: 'Get the details of a team in the account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        team_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(TeamSchema),
  deleteApiV1AccountsAccountIdTeamsTeamId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/accounts/{account_id}/teams/{team_id}',
      tags: ['Teams'],
      summary: 'Delete a team',
      description: 'Delete a team from the account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        team_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchApiV1AccountsAccountIdTeamsTeamId: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/accounts/{account_id}/teams/{team_id}',
      tags: ['Teams'],
      summary: 'Update a team',
      description: "Update a team's attributes",
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        team_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string').describe('The name of the team'),
        'description?': type('string').describe('The description of the team'),
        'allow_auto_assign?': type('boolean').describe(
          'If this setting is turned on, the system would automatically assign the conversation to an agent in the team while assigning the conversation to a team',
        ),
        'icon?': type('string').describe('An emoji or icon shown next to the team'),
        'icon_color?': type('string').describe('The color used for the team icon'),
      }),
    )
    .output(TeamSchema),
  getApiV1AccountsAccountIdTeamsTeamIdTeamMembers: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/teams/{team_id}/team_members',
      tags: ['Teams'],
      summary: 'List Agents in Team',
      description: 'Get Details of Agents in an Team',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        team_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(AgentSchema).array().describe('Array of all agents in the team')),
  postApiV1AccountsAccountIdTeamsTeamIdTeamMembers: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/teams/{team_id}/team_members',
      tags: ['Teams'],
      summary: 'Add a New Agent',
      description: 'Add a new Agent to Team',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        team_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        user_ids: type('number.integer[]').describe('IDs of users to be added to the team'),
      }),
    )
    .output(type(AgentSchema).array().describe('Array of all active agents')),
  deleteApiV1AccountsAccountIdTeamsTeamIdTeamMembers: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/accounts/{account_id}/teams/{team_id}/team_members',
      tags: ['Teams'],
      summary: 'Remove an Agent from Team',
      description: 'Remove an Agent from Team',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        team_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        user_ids: type('number.integer[]').describe('IDs of users to be deleted from the team'),
      }),
    ),
  patchApiV1AccountsAccountIdTeamsTeamIdTeamMembers: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/accounts/{account_id}/teams/{team_id}/team_members',
      tags: ['Teams'],
      summary: 'Update Agents in Team',
      description: 'All agents except the one passed in params will be removed',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        team_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        user_ids: type('number.integer[]').describe('IDs of users to be added to the team'),
      }),
    )
    .output(type(AgentSchema).array().describe('Array of all agents in the team')),
  getApiV1AccountsAccountIdCustomFilters: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/custom_filters',
      tags: ['Custom Filters'],
      summary: 'List all custom filters',
      description: 'List all custom filters in a category of a user',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter_type?': type("'conversation' | 'contact' | 'report'"),
      }),
    )
    .output(type(CustomFilterSchema).array().describe('Array of custom filters')),
  postApiV1AccountsAccountIdCustomFilters: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/custom_filters',
      tags: ['Custom Filters'],
      summary: 'Create a custom filter',
      description: 'Create a custom filter in the account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'filter_type?': type("'conversation' | 'contact' | 'report'"),
        'name?': type('string').describe('The name of the custom filter'),
        'type?': type("'conversation' | 'contact' | 'report'").describe(
          'The description about the custom filter',
        ),
        'query?': type({}).describe('A query that needs to be saved as a custom filter'),
      }),
    )
    .output(CustomFilterSchema),
  getApiV1AccountsAccountIdCustomFiltersCustomFilterId: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/custom_filters/{custom_filter_id}',
      tags: ['Custom Filters'],
      summary: 'Get a custom filter details',
      description: 'Get the details of a custom filter in the account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        custom_filter_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CustomFilterSchema),
  deleteApiV1AccountsAccountIdCustomFiltersCustomFilterId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/accounts/{account_id}/custom_filters/{custom_filter_id}',
      tags: ['Custom Filters'],
      summary: 'Delete a custom filter',
      description: 'Delete a custom filter from the account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        custom_filter_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchApiV1AccountsAccountIdCustomFiltersCustomFilterId: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/accounts/{account_id}/custom_filters/{custom_filter_id}',
      tags: ['Custom Filters'],
      summary: 'Update a custom filter',
      description: "Update a custom filter's attributes",
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        custom_filter_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'name?': type('string').describe('The name of the custom filter'),
        'type?': type("'conversation' | 'contact' | 'report'").describe(
          'The description about the custom filter',
        ),
        'query?': type({}).describe('A query that needs to be saved as a custom filter'),
      }),
    )
    .output(CustomFilterSchema),
  getApiV1AccountsAccountIdWebhooks: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/webhooks',
      tags: ['Webhooks'],
      summary: 'List all webhooks',
      description: 'List all webhooks in the account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(WebhookSchema).array().describe('Array of webhook objects')),
  postApiV1AccountsAccountIdWebhooks: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/webhooks',
      tags: ['Webhooks'],
      summary: 'Add a webhook',
      description: 'Add a webhook subscription to the account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'url?': type('string').describe('The url where the events should be sent'),
        'name?': type('string').describe('The name of the webhook'),
        'subscriptions?': type(
          "'conversation_created' | 'conversation_status_changed' | 'conversation_updated' | 'message_created' | 'message_updated' | 'contact_created' | 'contact_updated' | 'webwidget_triggered' | 'conversation_typing_on' | 'conversation_typing_off' | 'article_created' | 'article_updated' | 'article_deleted'",
        )
          .array()
          .describe('The events you want to subscribe to.'),
      }),
    )
    .output(WebhookSchema),
  deleteApiV1AccountsAccountIdWebhooksWebhookId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/accounts/{account_id}/webhooks/{webhook_id}',
      tags: ['Webhooks'],
      summary: 'Delete a webhook',
      description: 'Delete a webhook from the account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        webhook_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchApiV1AccountsAccountIdWebhooksWebhookId: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/accounts/{account_id}/webhooks/{webhook_id}',
      tags: ['Webhooks'],
      summary: 'Update a webhook object',
      description: 'Update a webhook object in the account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        webhook_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'url?': type('string').describe('The url where the events should be sent'),
        'name?': type('string').describe('The name of the webhook'),
        'subscriptions?': type(
          "'conversation_created' | 'conversation_status_changed' | 'conversation_updated' | 'message_created' | 'message_updated' | 'contact_created' | 'contact_updated' | 'webwidget_triggered' | 'conversation_typing_on' | 'conversation_typing_off' | 'article_created' | 'article_updated' | 'article_deleted'",
        )
          .array()
          .describe('The events you want to subscribe to.'),
      }),
    )
    .output(WebhookSchema),
  getApiV1AccountsAccountIdReportingEvents: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/reporting_events',
      tags: ['Reports'],
      summary: 'Account Reporting Events',
      description:
        'Get paginated reporting events for the account. This endpoint returns reporting events such as first response time, resolution time, and other metrics. Only administrators can access this endpoint. Results are paginated with 25 items per page.',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'page?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'since?': type('string'),
        'until?': type('string'),
        'inbox_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'user_id?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
        'name?': type('string'),
      }),
    )
    .output(ReportingEventsListResponseSchema),
  getApiV2AccountsAccountIdReports: oc
    .route({
      method: 'GET',
      path: '/api/v2/accounts/{account_id}/reports',
      tags: ['Reports'],
      summary: 'Get Account reports',
      description: 'Get Account reports for a specific type, metric and date range',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        metric: type(
          "'conversations_count' | 'incoming_messages_count' | 'outgoing_messages_count' | 'avg_first_response_time' | 'avg_resolution_time' | 'resolutions_count'",
        ),
        type: type("'account' | 'agent' | 'inbox' | 'label' | 'team'"),
        'id?': type('string'),
        'since?': type('string'),
        'until?': type('string'),
      }),
    )
    .output(
      type(type({ 'value?': 'string', 'timestamp?': 'number' }))
        .array()
        .describe('Array of date based conversation statistics'),
    ),
  getApiV2AccountsAccountIdReportsSummary: oc
    .route({
      method: 'GET',
      path: '/api/v2/accounts/{account_id}/reports/summary',
      tags: ['Reports'],
      summary: 'Get Account reports summary',
      description: 'Get Account reports summary for a specific type and date range',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        type: type("'account' | 'agent' | 'inbox' | 'label' | 'team'"),
        'id?': type('string'),
        'since?': type('string'),
        'until?': type('string'),
      }),
    )
    .output(AccountSummarySchema),
  getApiV2AccountsAccountIdReportsConversations: oc
    .route({
      method: 'GET',
      path: '/api/v2/accounts/{account_id}/reports/conversations',
      tags: ['Reports'],
      summary: 'Account Conversation Metrics',
      description: 'Get conversation metrics for Account',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        type: type("'account'"),
      }),
    )
    .output(
      type({ 'open?': 'number', 'unattended?': 'number', 'unassigned?': 'number' }).describe(
        'Object of account conversation metrics',
      ),
    ),
  getApiV2AccountsAccountIdReportsConversations: oc
    .route({
      method: 'GET',
      path: '/api/v2/accounts/{account_id}/reports/conversations/',
      tags: ['Reports'],
      summary: 'Agent Conversation Metrics',
      description: 'Get conversation metrics for Agent',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        type: type("'agent'"),
        'user_id?': type('string'),
      }),
    )
    .output(
      type(AgentConversationMetricsSchema)
        .array()
        .describe('Array of agent based conversation metrics'),
    ),
  getApiV2AccountsAccountIdSummaryReportsChannel: oc
    .route({
      method: 'GET',
      path: '/api/v2/accounts/{account_id}/summary_reports/channel',
      tags: ['Reports'],
      summary: 'Get conversation statistics grouped by channel type',
      description:
        'Get conversation counts grouped by channel type and status for a given date range.\nReturns statistics for each channel type including open, resolved, pending, snoozed, and total conversation counts.\n\n**Note:** This API endpoint is available only in Chatwoot version 4.10.0 and above. The date range is limited to a maximum of 6 months.\n',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'since?': type('string'),
        'until?': type('string'),
      }),
    )
    .output(ChannelSummarySchema),
  getApiV2AccountsAccountIdSummaryReportsInbox: oc
    .route({
      method: 'GET',
      path: '/api/v2/accounts/{account_id}/summary_reports/inbox',
      tags: ['Reports'],
      summary: 'Get conversation statistics grouped by inbox',
      description:
        'Get conversation statistics grouped by inbox for a given date range.\nReturns metrics for each inbox including conversation counts, resolution counts,\naverage first response time, average resolution time, and average reply time.\n',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'since?': type('string'),
        'until?': type('string'),
        'business_hours?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(InboxSummarySchema),
  getApiV2AccountsAccountIdSummaryReportsAgent: oc
    .route({
      method: 'GET',
      path: '/api/v2/accounts/{account_id}/summary_reports/agent',
      tags: ['Reports'],
      summary: 'Get conversation statistics grouped by agent',
      description:
        'Get conversation statistics grouped by agent for a given date range.\nReturns metrics for each agent including conversation counts, resolution counts,\naverage first response time, average resolution time, and average reply time.\n',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'since?': type('string'),
        'until?': type('string'),
        'business_hours?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(AgentSummarySchema),
  getApiV2AccountsAccountIdSummaryReportsTeam: oc
    .route({
      method: 'GET',
      path: '/api/v2/accounts/{account_id}/summary_reports/team',
      tags: ['Reports'],
      summary: 'Get conversation statistics grouped by team',
      description:
        'Get conversation statistics grouped by team for a given date range.\nReturns metrics for each team including conversation counts, resolution counts,\naverage first response time, average resolution time, and average reply time.\n',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'since?': type('string'),
        'until?': type('string'),
        'business_hours?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    )
    .output(TeamSummarySchema),
  getApiV2AccountsAccountIdReportsFirstResponseTimeDistribution: oc
    .route({
      method: 'GET',
      path: '/api/v2/accounts/{account_id}/reports/first_response_time_distribution',
      tags: ['Reports'],
      summary: 'Get first response time distribution by channel',
      description:
        'Get the distribution of first response times grouped by channel type.\nReturns conversation counts in different time buckets (0-1h, 1-4h, 4-8h, 8-24h, 24h+) for each channel type.\n\n**Note:** This API endpoint is available only in Chatwoot version 4.11.0 and above.\n',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'since?': type('string'),
        'until?': type('string'),
      }),
    )
    .output(FirstResponseTimeDistributionSchema),
  getApiV2AccountsAccountIdReportsInboxLabelMatrix: oc
    .route({
      method: 'GET',
      path: '/api/v2/accounts/{account_id}/reports/inbox_label_matrix',
      tags: ['Reports'],
      summary: 'Get inbox-label matrix report',
      description:
        'Get a matrix showing the count of conversations for each inbox-label combination.\nReturns a list of inboxes, labels, and a 2D matrix where each cell contains the count of conversations\nin a specific inbox that have a specific label applied.\n\n**Note:** This API endpoint is available only in Chatwoot version 4.11.0 and above.\n',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'since?': type('string'),
        'until?': type('string'),
        'inbox_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
        'label_ids?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
          ).array(),
        ),
      }),
    )
    .output(InboxLabelMatrixSchema),
  getApiV2AccountsAccountIdReportsOutgoingMessagesCount: oc
    .route({
      method: 'GET',
      path: '/api/v2/accounts/{account_id}/reports/outgoing_messages_count',
      tags: ['Reports'],
      summary: 'Get outgoing messages count grouped by entity',
      description:
        'Get the count of outgoing messages grouped by a specified entity (agent, team, inbox, or label).\nWhen grouped by agent, messages sent by bots (AgentBot, Captain::Assistant) are excluded.\n\n**Note:** This API endpoint is available only in Chatwoot version 4.11.0 and above.\n',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'since?': type('string'),
        'until?': type('string'),
        group_by: type("'agent' | 'team' | 'inbox' | 'label'"),
      }),
    )
    .output(OutgoingMessagesCountSchema),
  getAccountsAccountIdConversationsConversationIdMessages: oc
    .route({
      method: 'GET',
      path: '/accounts/{account_id}/conversations/{conversation_id}/messages',
      tags: ['Conversation'],
      summary: 'Get messages from a conversation',
      description: 'Returns all messages from a specific conversation',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        conversation_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        }),
      }),
    )
    .output(ConversationMessagesSchema),
  getApiV1AccountsAccountIdCampaigns: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/campaigns',
      tags: ['Campaigns'],
      summary: 'List campaigns',
      description:
        'List all campaigns in the account. The response is an unpaginated array. Requires an account administrator and API access enabled for the account.',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(type(CampaignSchema).array()),
  postApiV1AccountsAccountIdCampaigns: oc
    .route({
      method: 'POST',
      path: '/api/v1/accounts/{account_id}/campaigns',
      tags: ['Campaigns'],
      summary: 'Create a campaign',
      description:
        'Create a campaign. For a supported messaging inbox, provide scheduled_at to schedule a one-off campaign; omitting it makes the campaign eligible for the next scheduler run. Website campaigns use trigger_rules instead. Channel-specific campaign availability and requirements still apply. One-off campaigns require at least one audience label for delivery. WhatsApp campaigns also require template_params with the selected template name, language, and any variable values. A successful creation response does not confirm delivery. Requires an account administrator and API access enabled for the account.',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        campaign: type(
          type(CampaignFieldsSchema).and(
            type({ title: 'unknown', inbox_id: 'unknown', message: 'unknown' }),
          ),
        )
          .and(
            type(
              type(
                type({ trigger_rules: type({ url: 'string.url' }) }).describe(
                  'For a Website inbox, supply URL trigger rules. An audience is not required.',
                ),
              ).or(
                type({ audience: 'unknown' }).describe(
                  'For an SMS or Twilio SMS inbox, supply at least one audience label.',
                ),
              ),
            ).or(
              type({ audience: 'unknown', template_params: 'unknown' }).describe(
                'For a WhatsApp Cloud inbox with campaigns enabled, supply audience labels and template parameters.',
              ),
            ),
          )
          .describe(
            'Choose the variant matching the inbox referenced by inbox_id. The channel type is stored on the inbox and cannot be inferred from this request by a schema validator. These variants describe the inputs needed for delivery; creation can accept incomplete inputs without guaranteeing that the campaign will send.',
          ),
      }),
    )
    .output(CampaignSchema),
  getApiV1AccountsAccountIdCampaignsId: oc
    .route({
      method: 'GET',
      path: '/api/v1/accounts/{account_id}/campaigns/{id}',
      tags: ['Campaigns'],
      summary: 'Get a campaign',
      description:
        'Retrieve a campaign using its account-scoped ID. Requires an account administrator and API access enabled for the account.',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    )
    .output(CampaignSchema),
  deleteApiV1AccountsAccountIdCampaignsId: oc
    .route({
      method: 'DELETE',
      path: '/api/v1/accounts/{account_id}/campaigns/{id}',
      tags: ['Campaigns'],
      summary: 'Delete a campaign',
      description:
        'Delete a campaign from the account. Requires an account administrator and API access enabled for the account.',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
  patchApiV1AccountsAccountIdCampaignsId: oc
    .route({
      method: 'PATCH',
      path: '/api/v1/accounts/{account_id}/campaigns/{id}',
      tags: ['Campaigns'],
      summary: 'Update a campaign',
      description:
        'Update campaign fields, including scheduled_at to reschedule an active one-off campaign. Completed campaigns cannot be updated. Requires an account administrator and API access enabled for the account.',
      successDescription: 'Success',
    })
    .input(
      type({
        account_id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        id: type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        campaign: CampaignFieldsSchema,
      }),
    )
    .output(CampaignSchema),
}
