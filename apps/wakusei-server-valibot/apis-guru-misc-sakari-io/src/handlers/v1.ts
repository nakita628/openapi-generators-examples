import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      accountId: v.string(),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(100n),
        ),
      ),
      name: v.optional(v.string()),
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
    v.object({
      accountId: v.string(),
      filters: v.optional(
        v.partial(
          v.object({
            attributes: v.array(v.string()),
            contacts: v.array(v.string()),
            tags: v.array(v.string()),
          }),
        ),
      ),
      template: v.optional(v.string()),
      trigger: v.optional(
        v.partial(
          v.object({
            code: v.pipe(
              v.picklist(['M', 'S', 'FU']),
              v.description(
                'Campaign type specifies how it sources contacts and what event triggers its execution  Sort order\n  * `M` - Manual\n  * `S` - Scheduled\n  * `FU` - File Upload\n',
              ),
            ),
          }),
        ),
      ),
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
  .input(v.object({ accountId: v.string(), campaignId: v.string() }))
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
  .input(v.object({ accountId: v.string(), campaignId: v.string() }))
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
  .input(v.object({ accountId: v.string(), campaignId: v.string() }))
  .output(v.partial(v.object({ success: v.boolean() })))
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
    v.object({
      accountId: v.string(),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(100n),
        ),
      ),
      firstName: v.optional(v.string()),
      lastName: v.optional(v.string()),
      mobile: v.optional(v.string()),
      email: v.optional(v.string()),
      tags: v.optional(v.string()),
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
    v.object({
      accountId: v.string(),
      mergeStrategy: v.optional(v.picklist(['append', 'core', 'remove'])),
    }),
  )
  .output(v.union([ContactsResponseSchema, ContactUploadResponseSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountsAccountIdContactsContactId = os
  .route({
    method: 'GET',
    path: '/v1/accounts/{accountId}/contacts/{contactId}',
    tags: ['contacts'],
    summary: 'Fetch contact by ID',
    successDescription: 'successful operation',
  })
  .input(v.object({ accountId: v.string(), contactId: v.string() }))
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
  .input(v.object({ accountId: v.string(), contactId: v.string() }))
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
  .input(v.object({ accountId: v.string(), contactId: v.string() }))
  .output(v.partial(v.object({ success: v.boolean() })))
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
    v.object({
      accountId: v.string(),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(100n),
        ),
      ),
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
  .input(v.object({ accountId: v.string(), conversationId: v.string() }))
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
  .input(v.object({ accountId: v.string(), conversationId: v.string() }))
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
    v.object({
      accountId: v.string(),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(100n),
        ),
      ),
      contactId: v.optional(v.string()),
      conversationId: v.optional(v.string()),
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
    v.object({
      accountId: v.string(),
      contacts: v.optional(v.array(ContactRequestSchema)),
      conversationStrategy: v.optional(v.string()),
      conversations: v.optional(
        v.pipe(v.array(v.string()), v.description('List of conversation ids to send messages to')),
      ),
      filters: v.optional(
        v.partial(v.object({ attributes: v.array(v.object({})), tags: v.array(v.string()) })),
      ),
      media: v.optional(
        v.pipe(
          v.array(v.partial(v.object({ url: v.string() }))),
          v.description('List of media objects to attach to message'),
        ),
      ),
      phoneNumberFilter: v.optional(
        v.partial(v.object({ group: v.partial(v.object({ id: v.string() })) })),
      ),
      template: v.optional(v.string()),
      type: v.optional(v.picklist(['SMS', 'MMS'])),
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
  .input(v.object({ accountId: v.string(), messageId: v.string() }))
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
    v.object({
      accountId: v.string(),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(0n),
        ),
      ),
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
          v.minValue(1n),
          v.maxValue(100n),
        ),
      ),
      name: v.optional(v.string()),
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
    v.object({
      accountId: v.string(),
      name: v.optional(v.string()),
      template: v.optional(
        v.pipe(
          v.string(),
          v.metadata({ examples: ['Hi {{{firstName}}}. Grab 20% off today only at ABC Shoes'] }),
        ),
      ),
      type: v.optional(v.pipe(v.picklist(['SMS', 'Web']), v.metadata({ examples: ['SMS'] }))),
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
  .input(v.object({ accountId: v.string(), templateId: v.string() }))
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
  .input(v.object({ accountId: v.string(), templateId: v.string() }))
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
  .input(v.object({ accountId: v.string(), templateId: v.string() }))
  .output(v.partial(v.object({ success: v.boolean() })))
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
  .input(v.object({ accountId: v.string() }))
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
    v.object({
      accountId: v.string(),
      eventTypes: v.optional(
        v.array(
          v.picklist([
            'contact-created',
            'contact-updated',
            'contact-removed',
            'message-received',
            'message-sent',
            'message-status',
            'conversation-started',
            'contact-opt-out',
            'contact-opt-in',
            'list-opt-out',
            'list-opt-in',
          ]),
        ),
      ),
      url: v.optional(
        v.pipe(
          v.pipe(v.string(), v.url()),
          v.metadata({ examples: ['https://myserver.com/send/callback/here'] }),
        ),
      ),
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
  .input(v.object({ accountId: v.string(), url: v.string() }))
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
