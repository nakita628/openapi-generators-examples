import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      accountId: z.string(),
      offset: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).exactOptional(),
      name: z.string().exactOptional(),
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
    z.object({
      accountId: z.string(),
      filters: z
        .object({
          attributes: z.array(z.string()).exactOptional(),
          contacts: z.array(z.string()).exactOptional(),
          tags: z.array(z.string()).exactOptional(),
        })
        .exactOptional(),
      template: z.string().exactOptional(),
      trigger: z
        .object({
          code: z
            .enum(['M', 'S', 'FU'])
            .meta({
              description:
                'Campaign type specifies how it sources contacts and what event triggers its execution  Sort order\n  * `M` - Manual\n  * `S` - Scheduled\n  * `FU` - File Upload\n',
            })
            .exactOptional(),
        })
        .exactOptional(),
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
  .input(z.object({ accountId: z.string(), campaignId: z.string() }))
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
  .input(z.object({ accountId: z.string(), campaignId: z.string() }))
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
  .input(z.object({ accountId: z.string(), campaignId: z.string() }))
  .output(z.object({ success: z.boolean().exactOptional() }))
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
    z.object({
      accountId: z.string(),
      offset: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).exactOptional(),
      firstName: z.string().exactOptional(),
      lastName: z.string().exactOptional(),
      mobile: z.string().exactOptional(),
      email: z.string().exactOptional(),
      tags: z.string().exactOptional(),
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
    z.object({
      accountId: z.string(),
      mergeStrategy: z.enum(['append', 'core', 'remove']).exactOptional(),
    }),
  )
  .output(z.xor([ContactsResponseSchema, ContactUploadResponseSchema]))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getV1AccountsAccountIdContactsContactId = os
  .route({
    method: 'GET',
    path: '/v1/accounts/{accountId}/contacts/{contactId}',
    tags: ['contacts'],
    summary: 'Fetch contact by ID',
    successDescription: 'successful operation',
  })
  .input(z.object({ accountId: z.string(), contactId: z.string() }))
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
  .input(z.object({ accountId: z.string(), contactId: z.string() }))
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
  .input(z.object({ accountId: z.string(), contactId: z.string() }))
  .output(z.object({ success: z.boolean().exactOptional() }))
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
    z.object({
      accountId: z.string(),
      offset: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).exactOptional(),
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
  .input(z.object({ accountId: z.string(), conversationId: z.string() }))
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
  .input(z.object({ accountId: z.string(), conversationId: z.string() }))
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
    z.object({
      accountId: z.string(),
      offset: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).exactOptional(),
      contactId: z.string().exactOptional(),
      conversationId: z.string().exactOptional(),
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
    z.object({
      accountId: z.string(),
      contacts: z.array(ContactRequestSchema).exactOptional(),
      conversationStrategy: z.string().exactOptional(),
      conversations: z
        .array(z.string())
        .meta({ description: 'List of conversation ids to send messages to' })
        .exactOptional(),
      filters: z
        .object({
          attributes: z.array(z.object({})).exactOptional(),
          tags: z.array(z.string()).exactOptional(),
        })
        .exactOptional(),
      media: z
        .array(z.object({ url: z.string().exactOptional() }))
        .meta({ description: 'List of media objects to attach to message' })
        .exactOptional(),
      phoneNumberFilter: z
        .object({ group: z.object({ id: z.string().exactOptional() }).exactOptional() })
        .exactOptional(),
      template: z.string().exactOptional(),
      type: z.enum(['SMS', 'MMS']).exactOptional(),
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
  .input(z.object({ accountId: z.string(), messageId: z.string() }))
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
    z.object({
      accountId: z.string(),
      offset: z.coerce.bigint().pipe(z.int64().min(0n)).exactOptional(),
      limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).exactOptional(),
      name: z.string().exactOptional(),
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
    z.object({
      accountId: z.string(),
      name: z.string().exactOptional(),
      template: z
        .string()
        .meta({ examples: ['Hi {{{firstName}}}. Grab 20% off today only at ABC Shoes'] })
        .exactOptional(),
      type: z
        .enum(['SMS', 'Web'])
        .meta({ examples: ['SMS'] })
        .exactOptional(),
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
  .input(z.object({ accountId: z.string(), templateId: z.string() }))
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
  .input(z.object({ accountId: z.string(), templateId: z.string() }))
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
  .input(z.object({ accountId: z.string(), templateId: z.string() }))
  .output(z.object({ success: z.boolean().exactOptional() }))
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
  .input(z.object({ accountId: z.string() }))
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
    z.object({
      accountId: z.string(),
      eventTypes: z
        .array(
          z.enum([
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
        )
        .exactOptional(),
      url: z
        .url()
        .meta({ examples: ['https://myserver.com/send/callback/here'] })
        .exactOptional(),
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
  .input(z.object({ accountId: z.string(), url: z.string() }))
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
