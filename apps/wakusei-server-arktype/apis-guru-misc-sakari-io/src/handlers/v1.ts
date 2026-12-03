import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CampaignResponseSchema,
  CampaignsResponseSchema,
  ContactRequestSchema,
  ContactResponseSchema,
  ContactUploadResponseSchema,
  ContactsResponseSchema,
  ConversationResponseSchema,
  ConversationsResponseSchema,
  MessageResponseSchema,
  MessagesResponseSchema,
  SendMessagesResponseSchema,
  ShareFileResponseSchema,
  TemplateResponseSchema,
  TemplatesResponseSchema,
  WebhookResponseSchema,
  WebhooksResponseSchema,
} from '../components'

export const getV1AccountsAccountIdCampaigns = os
  .route({
    method: 'GET',
    path: '/v1/accounts/{accountId}/campaigns',
    tags: ['campaigns'],
    summary: 'Fetch campaigns',
    successDescription: 'successful operation',
  })
  .input(
    type({
      accountId: type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'name?': type('string'),
    }),
  )
  .output(CampaignsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AccountsAccountIdCampaigns = os
  .route({
    method: 'POST',
    path: '/v1/accounts/{accountId}/campaigns',
    tags: ['campaigns'],
    summary: 'Create campaign',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    type({
      accountId: type('string'),
      'filters?': type({ 'attributes?': 'string[]', 'contacts?': 'string[]', 'tags?': 'string[]' }),
      'template?': type('string'),
      'trigger?': type({
        'code?': type("'M' | 'S' | 'FU'").describe(
          'Campaign type specifies how it sources contacts and what event triggers its execution  Sort order\n  * `M` - Manual\n  * `S` - Scheduled\n  * `FU` - File Upload\n',
        ),
      }),
    }),
  )
  .output(CampaignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountsAccountIdCampaignsCampaignId = os
  .route({
    method: 'GET',
    path: '/v1/accounts/{accountId}/campaigns/{campaignId}',
    tags: ['campaigns'],
    summary: 'Fetch campaign by ID',
    successDescription: 'successful operation',
  })
  .input(type({ accountId: type('string'), campaignId: type('string') }))
  .output(CampaignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AccountsAccountIdCampaignsCampaignId = os
  .route({
    method: 'PUT',
    path: '/v1/accounts/{accountId}/campaigns/{campaignId}',
    tags: ['campaigns'],
    summary: 'Updates a campaign',
    successDescription: 'successful operation',
  })
  .input(type({ accountId: type('string'), campaignId: type('string') }))
  .output(CampaignResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AccountsAccountIdCampaignsCampaignId = os
  .route({
    method: 'DELETE',
    path: '/v1/accounts/{accountId}/campaigns/{campaignId}',
    tags: ['campaigns'],
    summary: 'Deletes a campaign',
    successDescription: 'successful operation',
  })
  .input(type({ accountId: type('string'), campaignId: type('string') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountsAccountIdContacts = os
  .route({
    method: 'GET',
    path: '/v1/accounts/{accountId}/contacts',
    tags: ['contacts'],
    summary: 'Fetch contacts',
    successDescription: 'successful operation',
  })
  .input(
    type({
      accountId: type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'firstName?': type('string'),
      'lastName?': type('string'),
      'mobile?': type('string'),
      'email?': type('string'),
      'tags?': type('string'),
    }),
  )
  .output(ContactsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AccountsAccountIdContacts = os
  .route({
    method: 'POST',
    path: '/v1/accounts/{accountId}/contacts',
    tags: ['contacts'],
    summary: 'Create contact',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    type({ accountId: type('string'), 'mergeStrategy?': type("'append' | 'core' | 'remove'") }),
  )
  .output(type(ContactsResponseSchema).or(ContactUploadResponseSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountsAccountIdContactsContactId = os
  .route({
    method: 'GET',
    path: '/v1/accounts/{accountId}/contacts/{contactId}',
    tags: ['contacts'],
    summary: 'Fetch contact by ID',
    successDescription: 'successful operation',
  })
  .input(type({ accountId: type('string'), contactId: type('string') }))
  .output(ContactResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AccountsAccountIdContactsContactId = os
  .route({
    method: 'PUT',
    path: '/v1/accounts/{accountId}/contacts/{contactId}',
    tags: ['contacts'],
    summary: 'Updates a contact',
    successDescription: 'successful operation',
  })
  .input(type({ accountId: type('string'), contactId: type('string') }))
  .output(ContactResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AccountsAccountIdContactsContactId = os
  .route({
    method: 'DELETE',
    path: '/v1/accounts/{accountId}/contacts/{contactId}',
    tags: ['contacts'],
    summary: 'Deletes a contact',
    successDescription: 'successful operation',
  })
  .input(type({ accountId: type('string'), contactId: type('string') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountsAccountIdConversations = os
  .route({
    method: 'GET',
    path: '/v1/accounts/{accountId}/conversations',
    tags: ['conversations'],
    summary: 'Fetch conversations',
    successDescription: 'successful operation',
  })
  .input(
    type({
      accountId: type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
    }),
  )
  .output(ConversationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountsAccountIdConversationsConversationId = os
  .route({
    method: 'GET',
    path: '/v1/accounts/{accountId}/conversations/{conversationId}',
    tags: ['conversations'],
    summary: 'Fetch conversation by ID',
    successDescription: 'successful operation',
  })
  .input(type({ accountId: type('string'), conversationId: type('string') }))
  .output(ConversationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AccountsAccountIdConversationsConversationIdClose = os
  .route({
    method: 'PUT',
    path: '/v1/accounts/{accountId}/conversations/{conversationId}/close',
    tags: ['conversations'],
    summary: 'Closes a conversation',
    successDescription: 'successful operation',
  })
  .input(type({ accountId: type('string'), conversationId: type('string') }))
  .output(ConversationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountsAccountIdMessages = os
  .route({
    method: 'GET',
    path: '/v1/accounts/{accountId}/messages',
    tags: ['messages'],
    summary: 'Fetch messages',
    successDescription: 'successful operation',
  })
  .input(
    type({
      accountId: type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'contactId?': type('string'),
      'conversationId?': type('string'),
    }),
  )
  .output(MessagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AccountsAccountIdMessages = os
  .route({
    method: 'POST',
    path: '/v1/accounts/{accountId}/messages',
    tags: ['messages'],
    summary: 'Send Messages',
    successDescription: 'successful operation',
  })
  .input(
    type({
      accountId: type('string'),
      'contacts?': type(ContactRequestSchema).array(),
      'conversationStrategy?': type('string'),
      'conversations?': type('string[]').describe('List of conversation ids to send messages to'),
      'filters?': type({ 'attributes?': type(type({})).array(), 'tags?': 'string[]' }),
      'media?': type(type({ 'url?': 'string' }))
        .array()
        .describe('List of media objects to attach to message'),
      'phoneNumberFilter?': type({ 'group?': type({ 'id?': 'string' }) }),
      'template?': type('string'),
      'type?': type("'SMS' | 'MMS'"),
    }),
  )
  .output(SendMessagesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountsAccountIdMessagesMessageId = os
  .route({
    method: 'GET',
    path: '/v1/accounts/{accountId}/messages/{messageId}',
    tags: ['messages'],
    summary: 'Fetch message by id',
    description: 'Returns a single messag',
    successDescription: 'successful operation',
  })
  .input(type({ accountId: type('string'), messageId: type('string') }))
  .output(MessageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountsAccountIdTemplates = os
  .route({
    method: 'GET',
    path: '/v1/accounts/{accountId}/templates',
    tags: ['templates'],
    summary: 'Fetch templates',
    successDescription: 'successful operation',
  })
  .input(
    type({
      accountId: type('string'),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 1n || ctx.mustBe('at least 1'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'name?': type('string'),
    }),
  )
  .output(TemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AccountsAccountIdTemplates = os
  .route({
    method: 'POST',
    path: '/v1/accounts/{accountId}/templates',
    tags: ['templates'],
    summary: 'Create template',
    successStatus: 201,
    successDescription: 'successful operation',
  })
  .input(
    type({
      accountId: type('string'),
      'name?': type('string'),
      'template?': type('string'),
      'type?': type("'SMS' | 'Web'"),
    }),
  )
  .output(TemplatesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountsAccountIdTemplatesTemplateId = os
  .route({
    method: 'GET',
    path: '/v1/accounts/{accountId}/templates/{templateId}',
    tags: ['templates'],
    summary: 'Fetch template by ID',
    successDescription: 'successful operation',
  })
  .input(type({ accountId: type('string'), templateId: type('string') }))
  .output(TemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putV1AccountsAccountIdTemplatesTemplateId = os
  .route({
    method: 'PUT',
    path: '/v1/accounts/{accountId}/templates/{templateId}',
    tags: ['templates'],
    summary: 'Updates a template',
    successDescription: 'successful operation',
  })
  .input(type({ accountId: type('string'), templateId: type('string') }))
  .output(TemplateResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AccountsAccountIdTemplatesTemplateId = os
  .route({
    method: 'DELETE',
    path: '/v1/accounts/{accountId}/templates/{templateId}',
    tags: ['templates'],
    summary: 'Deletes a template',
    successDescription: 'successful operation',
  })
  .input(type({ accountId: type('string'), templateId: type('string') }))
  .output(type({ 'success?': 'boolean' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountsAccountIdWebhooks = os
  .route({
    method: 'GET',
    path: '/v1/accounts/{accountId}/webhooks',
    tags: ['webhooks'],
    summary: 'Fetch active webhooks',
    description:
      'When messages are acknowledge by carriers, a notification is sent to the specified URL',
    successDescription: 'successful operation',
  })
  .input(type({ accountId: type('string') }))
  .output(WebhooksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1AccountsAccountIdWebhooks = os
  .route({
    method: 'POST',
    path: '/v1/accounts/{accountId}/webhooks',
    tags: ['webhooks'],
    summary: 'Subscribe to message events',
    description:
      'When messages are acknowledge by carriers, a notification is sent to the specified URL',
    successDescription: 'successful operation',
  })
  .input(
    type({
      accountId: type('string'),
      'eventTypes?': type(
        "'contact-created' | 'contact-updated' | 'contact-removed' | 'message-received' | 'message-sent' | 'message-status' | 'conversation-started' | 'contact-opt-out' | 'contact-opt-in' | 'list-opt-out' | 'list-opt-in'",
      ).array(),
      'url?': type('string.url'),
    }),
  )
  .output(WebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1AccountsAccountIdWebhooksUrl = os
  .route({
    method: 'DELETE',
    path: '/v1/accounts/{accountId}/webhooks/{url}',
    tags: ['webhooks'],
    summary: 'Unsubscribe to message events',
    description: 'Delete subscription for receiving notifications',
    successStatus: 204,
    successDescription: 'successful operation',
  })
  .input(type({ accountId: type('string'), url: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1ToolsSharefile = os
  .route({
    method: 'POST',
    path: '/v1/tools/sharefile',
    tags: ['tools'],
    summary:
      'Share file - use to host a file and generate a short link to be used directly in a message or as a link to media for a MMS',
    successDescription: 'successful operation',
  })
  .output(ShareFileResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
