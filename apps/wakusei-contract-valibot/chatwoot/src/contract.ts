import { oc } from '@orpc/contract'
import * as v from 'valibot'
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
        status: v.optional(
          v.pipe(
            v.picklist(['active', 'suspended']),
            v.description('The status of the account'),
            v.metadata({ examples: ['active'] }),
          ),
        ),
        limits: v.optional(
          v.pipe(
            v.object({}),
            v.description('The limits of the account'),
            v.metadata({ examples: [{}] }),
          ),
        ),
        custom_attributes: v.optional(
          v.pipe(
            v.object({}),
            v.description('The custom attributes of the account'),
            v.metadata({ examples: [{}] }),
          ),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        user_id: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('The ID of the user'),
          v.metadata({ examples: [1] }),
        ),
        role: v.pipe(
          v.string(),
          v.description('whether user is an administrator or agent'),
          v.metadata({ examples: ['administrator'] }),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          account_id: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The ID of the account'),
          ),
          user_id: v.pipe(v.pipe(v.number(), v.integer()), v.description('The ID of the user')),
          role: v.pipe(v.string(), v.description('whether user is an administrator or agent')),
        }),
      ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
    .output(v.pipe(v.array(AgentBotSchema), v.description('Array of agent bots'))),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
        account_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The account ID to associate the agent bot with'),
            v.metadata({ examples: [1] }),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the user'),
            v.metadata({ examples: ['Daniel'] }),
          ),
        ),
        display_name: v.optional(
          v.pipe(
            v.string(),
            v.description('Display name of the user'),
            v.metadata({ examples: ['Dan'] }),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('Email of the user'),
            v.metadata({ examples: ['daniel@acme.inc'] }),
          ),
        ),
        password: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Password must contain uppercase, lowercase letters, number and a special character',
            ),
            v.metadata({ examples: ['Password2!'] }),
          ),
        ),
        custom_attributes: v.optional(
          v.pipe(
            v.object({}),
            v.description('Custom attributes you want to associate with the user'),
            v.metadata({ examples: [{}] }),
          ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ url: v.pipe(v.string(), v.description('SSO url to autenticate the user')) }),
      ),
    ),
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
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          access_token: v.pipe(v.string(), v.description('Access token of the user')),
          expiry: v.pipe(
            v.nullable(v.pipe(v.number(), v.integer())),
            v.description('Expiry timestamp'),
          ),
          user: v.partial(
            v.object({
              id: v.pipe(v.pipe(v.number(), v.integer()), v.description('User ID')),
              name: v.pipe(v.string(), v.description("User's full name")),
              display_name: v.pipe(v.string(), v.description("User's display name")),
              email: v.pipe(v.string(), v.description("User's email address")),
              pubsub_token: v.pipe(v.string(), v.description("User's pubsub token")),
            }),
          ),
        }),
      ),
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
    .input(v.object({ inbox_identifier: v.string() }))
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
      v.object({
        inbox_identifier: v.string(),
        identifier: v.optional(
          v.pipe(
            v.string(),
            v.description('External identifier of the contact'),
            v.metadata({ examples: ['1234567890'] }),
          ),
        ),
        identifier_hash: v.optional(
          v.pipe(
            v.string(),
            v.description('Identifier hash prepared for HMAC authentication'),
            v.metadata({
              examples: ['e93275d4eba0e5679ad55f5360af00444e2a888df9b0afa3e8b691c3173725f9'],
            }),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('Email of the contact'),
            v.metadata({ examples: ['alice@acme.inc'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the contact'),
            v.metadata({ examples: ['Alice'] }),
          ),
        ),
        phone_number: v.optional(
          v.pipe(
            v.string(),
            v.description('Phone number of the contact'),
            v.metadata({ examples: ['+123456789'] }),
          ),
        ),
        avatar: v.optional(
          v.pipe(
            v.file(),
            v.description('Send the form data with the avatar image binary or use the avatar_url'),
          ),
        ),
        custom_attributes: v.optional(
          v.pipe(
            v.object({}),
            v.description('Custom attributes of the customer'),
            v.metadata({ examples: [{}] }),
          ),
        ),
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
    .input(v.object({ inbox_identifier: v.string(), contact_identifier: v.string() }))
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
      v.object({
        inbox_identifier: v.string(),
        contact_identifier: v.string(),
        identifier: v.optional(
          v.pipe(
            v.string(),
            v.description('External identifier of the contact'),
            v.metadata({ examples: ['1234567890'] }),
          ),
        ),
        identifier_hash: v.optional(
          v.pipe(
            v.string(),
            v.description('Identifier hash prepared for HMAC authentication'),
            v.metadata({
              examples: ['e93275d4eba0e5679ad55f5360af00444e2a888df9b0afa3e8b691c3173725f9'],
            }),
          ),
        ),
        email: v.optional(
          v.pipe(
            v.string(),
            v.description('Email of the contact'),
            v.metadata({ examples: ['alice@acme.inc'] }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.string(),
            v.description('Name of the contact'),
            v.metadata({ examples: ['Alice'] }),
          ),
        ),
        phone_number: v.optional(
          v.pipe(
            v.string(),
            v.description('Phone number of the contact'),
            v.metadata({ examples: ['+123456789'] }),
          ),
        ),
        avatar: v.optional(
          v.pipe(
            v.file(),
            v.description('Send the form data with the avatar image binary or use the avatar_url'),
          ),
        ),
        custom_attributes: v.optional(
          v.pipe(
            v.object({}),
            v.description('Custom attributes of the customer'),
            v.metadata({ examples: [{}] }),
          ),
        ),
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
      v.object({
        inbox_identifier: v.string(),
        contact_identifier: v.string(),
        identifier_hash: v.optional(v.string()),
      }),
    )
    .output(v.pipe(v.array(PublicConversationSchema), v.description('Array of conversations'))),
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
      v.object({
        inbox_identifier: v.string(),
        contact_identifier: v.string(),
        identifier_hash: v.optional(v.string()),
        custom_attributes: v.optional(
          v.pipe(
            v.object({}),
            v.description('Custom attributes of the conversation'),
            v.metadata({ examples: [{}] }),
          ),
        ),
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
      v.object({
        inbox_identifier: v.string(),
        contact_identifier: v.string(),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        identifier_hash: v.optional(v.string()),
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
        v.object({
          inbox_identifier: v.string(),
          contact_identifier: v.string(),
          conversation_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          identifier_hash: v.optional(v.string()),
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
        v.object({
          inbox_identifier: v.string(),
          contact_identifier: v.string(),
          conversation_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          identifier_hash: v.optional(v.string()),
          typing_status: v.string(),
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
        v.object({
          inbox_identifier: v.string(),
          contact_identifier: v.string(),
          conversation_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          identifier_hash: v.optional(v.string()),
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
        v.object({
          inbox_identifier: v.string(),
          contact_identifier: v.string(),
          conversation_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          identifier_hash: v.optional(v.string()),
        }),
      )
      .output(v.pipe(v.array(PublicMessageSchema), v.description('Array of messages'))),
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
        v.object({
          inbox_identifier: v.string(),
          contact_identifier: v.string(),
          conversation_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          identifier_hash: v.optional(v.string()),
          content: v.optional(
            v.pipe(
              v.string(),
              v.description('Content for the message'),
              v.metadata({ examples: ['Hello, how can I help you?'] }),
            ),
          ),
          echo_id: v.optional(
            v.pipe(
              v.string(),
              v.description('Temporary identifier which will be passed back via websockets'),
              v.metadata({ examples: ['1234567890'] }),
            ),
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
        v.object({
          inbox_identifier: v.string(),
          contact_identifier: v.string(),
          conversation_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          message_id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          identifier_hash: v.optional(v.string()),
          submitted_values: v.optional(
            v.pipe(
              v.partial(
                v.object({
                  name: v.pipe(
                    v.string(),
                    v.description('The name of the submiitted value'),
                    v.metadata({ examples: ['My Name'] }),
                  ),
                  title: v.pipe(
                    v.string(),
                    v.description('The title of the submitted value'),
                    v.metadata({ examples: ['My Title'] }),
                  ),
                  value: v.pipe(
                    v.string(),
                    v.description('The value of the submitted value'),
                    v.metadata({ examples: ['value'] }),
                  ),
                  csat_survey_response: v.pipe(
                    v.partial(
                      v.object({
                        feedback_message: v.pipe(
                          v.string(),
                          v.description('The feedback message of the CSAT survey response'),
                          v.metadata({ examples: ['Great service!'] }),
                        ),
                        rating: v.pipe(
                          v.pipe(v.number(), v.integer()),
                          v.description('The rating of the CSAT survey response'),
                          v.metadata({ examples: [5] }),
                        ),
                      }),
                    ),
                    v.description('The CSAT survey response'),
                  ),
                }),
              ),
              v.description('Replies to the Bot Message Types'),
            ),
          ),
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
      v.object({
        conversation_uuid: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        q: v.optional(v.string()),
        types: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.pipe(v.string(), v.metadata({ examples: ['Inbox'] }))),
          ),
        ),
        since: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1755388800] }),
          ),
        ),
        until: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            v.metadata({ examples: [1755993599] }),
          ),
        ),
        sort: v.optional(v.optional(v.picklist(['desc', 'asc']), 'desc')),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.pipe(v.array(AgentBotSchema), v.description('Array of agent bots'))),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.pipe(v.array(AgentSchema), v.description('Array of all active agents'))),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.pipe(v.array(CannedResponseSchema), v.description('Array of all canned responses'))),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        attribute_model: v.picklist(['0', '1']),
      }),
    )
    .output(
      v.pipe(v.array(CustomAttributeSchema), v.description('Array of all custom attributes')),
    ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        labels: v.pipe(
          v.array(v.string()),
          v.description('Array of labels (comma-separated strings)'),
          v.metadata({ examples: [['support', 'billing']] }),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        inbox_id: v.pipe(
          v.number(),
          v.description('The ID of the inbox'),
          v.metadata({ examples: [1] }),
        ),
        source_id: v.optional(v.pipe(v.string(), v.description('Contact Inbox Source Id'))),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        column_names: v.optional(
          v.pipe(
            v.optional(v.array(v.string()), ['id', 'name', 'email', 'phone_number', 'labels']),
            v.description(
              'Contact column names to export. Omitted or empty uses the default columns.',
            ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        portal_slug: v.string(),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        status: v.optional(
          v.optional(v.picklist(['all', 'open', 'resolved', 'pending', 'snoozed']), 'open'),
        ),
        q: v.optional(v.string()),
        inbox_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        team_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        assignee_type: v.optional(
          v.optional(v.picklist(['me', 'unassigned', 'all', 'assigned']), 'all'),
        ),
        status: v.optional(
          v.optional(v.picklist(['all', 'open', 'resolved', 'pending', 'snoozed']), 'open'),
        ),
        sort_by: v.optional(
          v.optional(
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
        ),
        q: v.optional(v.string()),
        inbox_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        team_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        labels: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        sort_by: v.optional(
          v.optional(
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        custom_attributes: v.pipe(
          v.object({}),
          v.description('The custom attributes to be set for the conversation'),
          v.metadata({ examples: [{ order_id: '12345', previous_conversation: '67890' }] }),
        ),
        merge: v.optional(
          v.pipe(
            v.optional(v.boolean(), false),
            v.description(
              'When true, only the keys sent in `custom_attributes` are updated and the remaining keys are kept intact. When false (default), the whole custom attributes hash is replaced. Use the destroy_custom_attributes endpoint to remove keys.',
            ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        labels: v.pipe(
          v.array(v.string()),
          v.description('Array of labels (comma-separated strings)'),
          v.metadata({ examples: [['support', 'billing']] }),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(
      v.pipe(
        v.array(ReportingEventSchema),
        v.description('Array of reporting events for the conversation'),
      ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ payload: v.pipe(v.array(InboxSchema), v.description('Array of inboxes')) }),
      ),
    ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        agent_bot: v.pipe(v.number(), v.description('Agent bot ID'), v.metadata({ examples: [1] })),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        inbox_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          payload: v.pipe(v.array(AgentSchema), v.description('Array of all active agents')),
        }),
      ),
    ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
    ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        inbox_id: v.pipe(v.string(), v.description('The ID of the inbox')),
        user_ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('IDs of users to be deleted from the inbox'),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
    ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({ payload: v.pipe(v.array(LabelSchema), v.description('Array of labels')) }),
      ),
    ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        after: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        before: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
    .output(v.intersect([GenericIdSchema, MessageSchema])),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        message_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        message_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        status: v.pipe(
          v.picklist(['sent', 'delivered', 'read', 'failed']),
          v.description('The new status of the message'),
        ),
        external_error: v.optional(
          v.pipe(v.string(), v.description('Error description, stored only when status is failed')),
        ),
      }),
    )
    .output(v.intersect([GenericIdSchema, MessageSchema])),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(
      v.partial(
        v.object({
          payload: v.pipe(
            v.array(IntegrationsAppSchema),
            v.description('Array of Integration apps'),
          ),
        }),
      ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        hook_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        hook_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.pipe(v.array(TeamSchema), v.description('Array of teams'))),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        team_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        team_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        team_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        team_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.pipe(v.array(AgentSchema), v.description('Array of all agents in the team'))),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        team_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        user_ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('IDs of users to be added to the team'),
          v.metadata({ examples: [[1]] }),
        ),
      }),
    )
    .output(v.pipe(v.array(AgentSchema), v.description('Array of all active agents'))),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        team_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        user_ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('IDs of users to be deleted from the team'),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        team_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        user_ids: v.pipe(
          v.array(v.pipe(v.number(), v.integer())),
          v.description('IDs of users to be added to the team'),
          v.metadata({ examples: [[1]] }),
        ),
      }),
    )
    .output(v.pipe(v.array(AgentSchema), v.description('Array of all agents in the team'))),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        filter_type: v.optional(v.picklist(['conversation', 'contact', 'report'])),
      }),
    )
    .output(v.pipe(v.array(CustomFilterSchema), v.description('Array of custom filters'))),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        custom_filter_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        custom_filter_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        custom_filter_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.pipe(v.array(WebhookSchema), v.description('Array of webhook objects'))),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        webhook_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        webhook_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        since: v.optional(v.string()),
        until: v.optional(v.string()),
        inbox_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        user_id: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
        name: v.optional(v.string()),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        type: v.picklist(['account', 'agent', 'inbox', 'label', 'team']),
        id: v.optional(v.string()),
        since: v.optional(v.string()),
        until: v.optional(v.string()),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        type: v.literal('account'),
      }),
    )
    .output(
      v.pipe(
        v.partial(v.object({ open: v.number(), unattended: v.number(), unassigned: v.number() })),
        v.description('Object of account conversation metrics'),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        type: v.literal('agent'),
        user_id: v.optional(v.string()),
      }),
    )
    .output(
      v.pipe(
        v.array(AgentConversationMetricsSchema),
        v.description('Array of agent based conversation metrics'),
      ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        since: v.optional(v.string()),
        until: v.optional(v.string()),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        since: v.optional(v.string()),
        until: v.optional(v.string()),
        business_hours: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        since: v.optional(v.string()),
        until: v.optional(v.string()),
        business_hours: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        since: v.optional(v.string()),
        until: v.optional(v.string()),
        business_hours: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        since: v.optional(v.string()),
        until: v.optional(v.string()),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        since: v.optional(v.string()),
        until: v.optional(v.string()),
        inbox_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
        ),
        label_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
            ),
          ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        since: v.optional(v.string()),
        until: v.optional(v.string()),
        group_by: v.picklist(['agent', 'team', 'inbox', 'label']),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        conversation_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      }),
    )
    .output(v.array(CampaignSchema)),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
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
      v.object({
        account_id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
        campaign: CampaignFieldsSchema,
      }),
    )
    .output(CampaignSchema),
}
