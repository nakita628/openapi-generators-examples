import { oc } from '@orpc/contract'
import * as z from 'zod'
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
        status: z
          .enum(['active', 'suspended'])
          .meta({ description: 'The status of the account', examples: ['active'] })
          .exactOptional(),
        limits: z
          .object({})
          .meta({ description: 'The limits of the account', examples: [{}] })
          .exactOptional(),
        custom_attributes: z
          .object({})
          .meta({ description: 'The custom attributes of the account', examples: [{}] })
          .exactOptional(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        user_id: z.int().meta({ description: 'The ID of the user', examples: [1] }),
        role: z
          .string()
          .meta({
            description: 'whether user is an administrator or agent',
            examples: ['administrator'],
          }),
      }),
    )
    .output(
      z.object({
        account_id: z.int().meta({ description: 'The ID of the account' }).exactOptional(),
        user_id: z.int().meta({ description: 'The ID of the user' }).exactOptional(),
        role: z
          .string()
          .meta({ description: 'whether user is an administrator or agent' })
          .exactOptional(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
    .output(z.array(AgentBotSchema).meta({ description: 'Array of agent bots' })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
        account_id: z
          .int()
          .meta({ description: 'The account ID to associate the agent bot with', examples: [1] })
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        name: z
          .string()
          .meta({ description: 'Name of the user', examples: ['Daniel'] })
          .exactOptional(),
        display_name: z
          .string()
          .meta({ description: 'Display name of the user', examples: ['Dan'] })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'Email of the user', examples: ['daniel@acme.inc'] })
          .exactOptional(),
        password: z
          .string()
          .meta({
            description:
              'Password must contain uppercase, lowercase letters, number and a special character',
            examples: ['Password2!'],
          })
          .exactOptional(),
        custom_attributes: z
          .object({})
          .meta({
            description: 'Custom attributes you want to associate with the user',
            examples: [{}],
          })
          .exactOptional(),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(
      z.object({
        url: z.string().meta({ description: 'SSO url to autenticate the user' }).exactOptional(),
      }),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(
      z.object({
        access_token: z.string().meta({ description: 'Access token of the user' }).exactOptional(),
        expiry: z.int().nullable().meta({ description: 'Expiry timestamp' }).exactOptional(),
        user: z
          .object({
            id: z.int().meta({ description: 'User ID' }).exactOptional(),
            name: z.string().meta({ description: "User's full name" }).exactOptional(),
            display_name: z.string().meta({ description: "User's display name" }).exactOptional(),
            email: z.string().meta({ description: "User's email address" }).exactOptional(),
            pubsub_token: z.string().meta({ description: "User's pubsub token" }).exactOptional(),
          })
          .exactOptional(),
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
    .input(z.object({ inbox_identifier: z.string() }))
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
      z.object({
        inbox_identifier: z.string(),
        identifier: z
          .string()
          .meta({ description: 'External identifier of the contact', examples: ['1234567890'] })
          .exactOptional(),
        identifier_hash: z
          .string()
          .meta({
            description: 'Identifier hash prepared for HMAC authentication',
            examples: ['e93275d4eba0e5679ad55f5360af00444e2a888df9b0afa3e8b691c3173725f9'],
          })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'Email of the contact', examples: ['alice@acme.inc'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of the contact', examples: ['Alice'] })
          .exactOptional(),
        phone_number: z
          .string()
          .meta({ description: 'Phone number of the contact', examples: ['+123456789'] })
          .exactOptional(),
        avatar: z
          .file()
          .meta({
            description: 'Send the form data with the avatar image binary or use the avatar_url',
          })
          .exactOptional(),
        custom_attributes: z
          .object({})
          .meta({ description: 'Custom attributes of the customer', examples: [{}] })
          .exactOptional(),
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
    .input(z.object({ inbox_identifier: z.string(), contact_identifier: z.string() }))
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
      z.object({
        inbox_identifier: z.string(),
        contact_identifier: z.string(),
        identifier: z
          .string()
          .meta({ description: 'External identifier of the contact', examples: ['1234567890'] })
          .exactOptional(),
        identifier_hash: z
          .string()
          .meta({
            description: 'Identifier hash prepared for HMAC authentication',
            examples: ['e93275d4eba0e5679ad55f5360af00444e2a888df9b0afa3e8b691c3173725f9'],
          })
          .exactOptional(),
        email: z
          .string()
          .meta({ description: 'Email of the contact', examples: ['alice@acme.inc'] })
          .exactOptional(),
        name: z
          .string()
          .meta({ description: 'Name of the contact', examples: ['Alice'] })
          .exactOptional(),
        phone_number: z
          .string()
          .meta({ description: 'Phone number of the contact', examples: ['+123456789'] })
          .exactOptional(),
        avatar: z
          .file()
          .meta({
            description: 'Send the form data with the avatar image binary or use the avatar_url',
          })
          .exactOptional(),
        custom_attributes: z
          .object({})
          .meta({ description: 'Custom attributes of the customer', examples: [{}] })
          .exactOptional(),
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
      z.object({
        inbox_identifier: z.string(),
        contact_identifier: z.string(),
        identifier_hash: z.string().exactOptional(),
      }),
    )
    .output(z.array(PublicConversationSchema).meta({ description: 'Array of conversations' })),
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
      z.object({
        inbox_identifier: z.string(),
        contact_identifier: z.string(),
        identifier_hash: z.string().exactOptional(),
        custom_attributes: z
          .object({})
          .meta({ description: 'Custom attributes of the conversation', examples: [{}] })
          .exactOptional(),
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
      z.object({
        inbox_identifier: z.string(),
        contact_identifier: z.string(),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        identifier_hash: z.string().exactOptional(),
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
        z.object({
          inbox_identifier: z.string(),
          contact_identifier: z.string(),
          conversation_id: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          identifier_hash: z.string().exactOptional(),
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
        z.object({
          inbox_identifier: z.string(),
          contact_identifier: z.string(),
          conversation_id: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          identifier_hash: z.string().exactOptional(),
          typing_status: z.string(),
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
        z.object({
          inbox_identifier: z.string(),
          contact_identifier: z.string(),
          conversation_id: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          identifier_hash: z.string().exactOptional(),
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
        z.object({
          inbox_identifier: z.string(),
          contact_identifier: z.string(),
          conversation_id: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          identifier_hash: z.string().exactOptional(),
        }),
      )
      .output(z.array(PublicMessageSchema).meta({ description: 'Array of messages' })),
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
        z.object({
          inbox_identifier: z.string(),
          contact_identifier: z.string(),
          conversation_id: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          identifier_hash: z.string().exactOptional(),
          content: z
            .string()
            .meta({
              description: 'Content for the message',
              examples: ['Hello, how can I help you?'],
            })
            .exactOptional(),
          echo_id: z
            .string()
            .meta({
              description: 'Temporary identifier which will be passed back via websockets',
              examples: ['1234567890'],
            })
            .exactOptional(),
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
        z.object({
          inbox_identifier: z.string(),
          contact_identifier: z.string(),
          conversation_id: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          message_id: z.preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          ),
          identifier_hash: z.string().exactOptional(),
          submitted_values: z
            .object({
              name: z
                .string()
                .meta({ description: 'The name of the submiitted value', examples: ['My Name'] })
                .exactOptional(),
              title: z
                .string()
                .meta({ description: 'The title of the submitted value', examples: ['My Title'] })
                .exactOptional(),
              value: z
                .string()
                .meta({ description: 'The value of the submitted value', examples: ['value'] })
                .exactOptional(),
              csat_survey_response: z
                .object({
                  feedback_message: z
                    .string()
                    .meta({
                      description: 'The feedback message of the CSAT survey response',
                      examples: ['Great service!'],
                    })
                    .exactOptional(),
                  rating: z
                    .int()
                    .meta({ description: 'The rating of the CSAT survey response', examples: [5] })
                    .exactOptional(),
                })
                .meta({ description: 'The CSAT survey response' })
                .exactOptional(),
            })
            .meta({ description: 'Replies to the Bot Message Types' })
            .exactOptional(),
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
      z.object({
        conversation_uuid: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        q: z.string().exactOptional(),
        types: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: ['Inbox'] })),
          )
          .exactOptional(),
        since: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .meta({ examples: [1755388800] })
          .exactOptional(),
        until: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(AgentBotSchema).meta({ description: 'Array of agent bots' })),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(AgentSchema).meta({ description: 'Array of all active agents' })),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(CannedResponseSchema).meta({ description: 'Array of all canned responses' })),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        attribute_model: z.enum(['0', '1']),
      }),
    )
    .output(z.array(CustomAttributeSchema).meta({ description: 'Array of all custom attributes' })),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        labels: z
          .array(z.string())
          .meta({
            description: 'Array of labels (comma-separated strings)',
            examples: [['support', 'billing']],
          }),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        inbox_id: z.number().meta({ description: 'The ID of the inbox', examples: [1] }),
        source_id: z.string().meta({ description: 'Contact Inbox Source Id' }).exactOptional(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        portal_slug: z.string(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        status: z
          .enum(['all', 'open', 'resolved', 'pending', 'snoozed'])
          .default('open')
          .exactOptional(),
        q: z.string().exactOptional(),
        inbox_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        team_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        labels: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
        inbox_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        team_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        labels: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        labels: z
          .array(z.string())
          .meta({
            description: 'Array of labels (comma-separated strings)',
            examples: [['support', 'billing']],
          }),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(
      z
        .array(ReportingEventSchema)
        .meta({ description: 'Array of reporting events for the conversation' }),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(
      z.object({
        payload: z.array(InboxSchema).meta({ description: 'Array of inboxes' }).exactOptional(),
      }),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        name: z.string().exactOptional(),
      }),
    )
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
        agent_bot: z.number().meta({ description: 'Agent bot ID', examples: [1] }),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        inbox_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(
      z.object({
        payload: z
          .array(AgentSchema)
          .meta({ description: 'Array of all active agents' })
          .exactOptional(),
      }),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        inbox_id: z.string().meta({ description: 'The ID of the inbox' }),
        user_ids: z
          .array(z.int())
          .meta({ description: 'IDs of users to be deleted from the inbox' }),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(
      z.object({
        payload: z.array(LabelSchema).meta({ description: 'Array of labels' }).exactOptional(),
      }),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        before: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
    .output(z.intersection(GenericIdSchema, MessageSchema)),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        message_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        conversation_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        message_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        status: z
          .enum(['sent', 'delivered', 'read', 'failed'])
          .meta({ description: 'The new status of the message' }),
        external_error: z
          .string()
          .meta({ description: 'Error description, stored only when status is failed' })
          .exactOptional(),
      }),
    )
    .output(z.intersection(GenericIdSchema, MessageSchema)),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(
      z.object({
        payload: z
          .array(IntegrationsAppSchema)
          .meta({ description: 'Array of Integration apps' })
          .exactOptional(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        hook_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        hook_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(TeamSchema).meta({ description: 'Array of teams' })),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        team_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        team_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        team_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        team_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(AgentSchema).meta({ description: 'Array of all agents in the team' })),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        team_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        user_ids: z
          .array(z.int())
          .meta({ description: 'IDs of users to be added to the team', examples: [[1]] }),
      }),
    )
    .output(z.array(AgentSchema).meta({ description: 'Array of all active agents' })),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        team_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        user_ids: z
          .array(z.int())
          .meta({ description: 'IDs of users to be deleted from the team' }),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        team_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        user_ids: z
          .array(z.int())
          .meta({ description: 'IDs of users to be added to the team', examples: [[1]] }),
      }),
    )
    .output(z.array(AgentSchema).meta({ description: 'Array of all agents in the team' })),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        filter_type: z.enum(['conversation', 'contact', 'report']).exactOptional(),
      }),
    )
    .output(z.array(CustomFilterSchema).meta({ description: 'Array of custom filters' })),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        custom_filter_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        custom_filter_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        custom_filter_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(WebhookSchema).meta({ description: 'Array of webhook objects' })),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        webhook_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        webhook_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        since: z.string().exactOptional(),
        until: z.string().exactOptional(),
        inbox_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        user_id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .exactOptional(),
        name: z.string().exactOptional(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        type: z.enum(['account', 'agent', 'inbox', 'label', 'team']),
        id: z.string().exactOptional(),
        since: z.string().exactOptional(),
        until: z.string().exactOptional(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        type: z.literal('account'),
      }),
    )
    .output(
      z
        .object({
          open: z.number().exactOptional(),
          unattended: z.number().exactOptional(),
          unassigned: z.number().exactOptional(),
        })
        .meta({ description: 'Object of account conversation metrics' }),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        type: z.literal('agent'),
        user_id: z.string().exactOptional(),
      }),
    )
    .output(
      z
        .array(AgentConversationMetricsSchema)
        .meta({ description: 'Array of agent based conversation metrics' }),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        since: z.string().exactOptional(),
        until: z.string().exactOptional(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        since: z.string().exactOptional(),
        until: z.string().exactOptional(),
        business_hours: z.stringbool().exactOptional(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        since: z.string().exactOptional(),
        until: z.string().exactOptional(),
        business_hours: z.stringbool().exactOptional(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        since: z.string().exactOptional(),
        until: z.string().exactOptional(),
        business_hours: z.stringbool().exactOptional(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        since: z.string().exactOptional(),
        until: z.string().exactOptional(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        since: z.string().exactOptional(),
        until: z.string().exactOptional(),
        inbox_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
        label_ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.number().int(),
              ),
            ),
          )
          .exactOptional(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        since: z.string().exactOptional(),
        until: z.string().exactOptional(),
        group_by: z.enum(['agent', 'team', 'inbox', 'label']),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        conversation_id: z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.number(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
      }),
    )
    .output(z.array(CampaignSchema)),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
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
      z.object({
        account_id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        campaign: CampaignFieldsSchema,
      }),
    )
    .output(CampaignSchema),
}
