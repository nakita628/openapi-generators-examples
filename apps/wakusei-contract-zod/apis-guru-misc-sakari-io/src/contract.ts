import { oc } from '@orpc/contract'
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
  TokenRequestSchema,
  TokenResponseSchema,
  WebhookResponseSchema,
  WebhooksResponseSchema,
} from './components'

export const contract = {
  postOauth2Token: oc
    .route({
      method: 'POST',
      path: '/oauth2/token',
      tags: ['authentication'],
      summary: 'Get token for accessing APIs',
      successDescription: 'successful operation',
    })
    .input(TokenRequestSchema)
    .output(TokenResponseSchema),
  getV1AccountsAccountIdCampaigns: oc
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
    .output(CampaignsResponseSchema),
  postV1AccountsAccountIdCampaigns: oc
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
    .output(CampaignResponseSchema),
  getV1AccountsAccountIdCampaignsCampaignId: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/{accountId}/campaigns/{campaignId}',
      tags: ['campaigns'],
      summary: 'Fetch campaign by ID',
      successDescription: 'successful operation',
    })
    .input(z.object({ accountId: z.string(), campaignId: z.string() }))
    .output(CampaignResponseSchema),
  putV1AccountsAccountIdCampaignsCampaignId: oc
    .route({
      method: 'PUT',
      path: '/v1/accounts/{accountId}/campaigns/{campaignId}',
      tags: ['campaigns'],
      summary: 'Updates a campaign',
      successDescription: 'successful operation',
    })
    .input(z.object({ accountId: z.string(), campaignId: z.string() }))
    .output(CampaignResponseSchema),
  deleteV1AccountsAccountIdCampaignsCampaignId: oc
    .route({
      method: 'DELETE',
      path: '/v1/accounts/{accountId}/campaigns/{campaignId}',
      tags: ['campaigns'],
      summary: 'Deletes a campaign',
      successDescription: 'successful operation',
    })
    .input(z.object({ accountId: z.string(), campaignId: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  getV1AccountsAccountIdContacts: oc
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
    .output(ContactsResponseSchema),
  postV1AccountsAccountIdContacts: oc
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
    .output(z.xor([ContactsResponseSchema, ContactUploadResponseSchema])),
  getV1AccountsAccountIdContactsContactId: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/{accountId}/contacts/{contactId}',
      tags: ['contacts'],
      summary: 'Fetch contact by ID',
      successDescription: 'successful operation',
    })
    .input(z.object({ accountId: z.string(), contactId: z.string() }))
    .output(ContactResponseSchema),
  putV1AccountsAccountIdContactsContactId: oc
    .route({
      method: 'PUT',
      path: '/v1/accounts/{accountId}/contacts/{contactId}',
      tags: ['contacts'],
      summary: 'Updates a contact',
      successDescription: 'successful operation',
    })
    .input(z.object({ accountId: z.string(), contactId: z.string() }))
    .output(ContactResponseSchema),
  deleteV1AccountsAccountIdContactsContactId: oc
    .route({
      method: 'DELETE',
      path: '/v1/accounts/{accountId}/contacts/{contactId}',
      tags: ['contacts'],
      summary: 'Deletes a contact',
      successDescription: 'successful operation',
    })
    .input(z.object({ accountId: z.string(), contactId: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  getV1AccountsAccountIdConversations: oc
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
    .output(ConversationsResponseSchema),
  getV1AccountsAccountIdConversationsConversationId: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/{accountId}/conversations/{conversationId}',
      tags: ['conversations'],
      summary: 'Fetch conversation by ID',
      successDescription: 'successful operation',
    })
    .input(z.object({ accountId: z.string(), conversationId: z.string() }))
    .output(ConversationResponseSchema),
  putV1AccountsAccountIdConversationsConversationIdClose: oc
    .route({
      method: 'PUT',
      path: '/v1/accounts/{accountId}/conversations/{conversationId}/close',
      tags: ['conversations'],
      summary: 'Closes a conversation',
      successDescription: 'successful operation',
    })
    .input(z.object({ accountId: z.string(), conversationId: z.string() }))
    .output(ConversationResponseSchema),
  getV1AccountsAccountIdMessages: oc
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
    .output(MessagesResponseSchema),
  postV1AccountsAccountIdMessages: oc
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
    .output(SendMessagesResponseSchema),
  getV1AccountsAccountIdMessagesMessageId: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/{accountId}/messages/{messageId}',
      tags: ['messages'],
      summary: 'Fetch message by id',
      description: 'Returns a single messag',
      successDescription: 'successful operation',
    })
    .input(z.object({ accountId: z.string(), messageId: z.string() }))
    .output(MessageResponseSchema),
  getV1AccountsAccountIdTemplates: oc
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
    .output(TemplatesResponseSchema),
  postV1AccountsAccountIdTemplates: oc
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
    .output(TemplatesResponseSchema),
  getV1AccountsAccountIdTemplatesTemplateId: oc
    .route({
      method: 'GET',
      path: '/v1/accounts/{accountId}/templates/{templateId}',
      tags: ['templates'],
      summary: 'Fetch template by ID',
      successDescription: 'successful operation',
    })
    .input(z.object({ accountId: z.string(), templateId: z.string() }))
    .output(TemplateResponseSchema),
  putV1AccountsAccountIdTemplatesTemplateId: oc
    .route({
      method: 'PUT',
      path: '/v1/accounts/{accountId}/templates/{templateId}',
      tags: ['templates'],
      summary: 'Updates a template',
      successDescription: 'successful operation',
    })
    .input(z.object({ accountId: z.string(), templateId: z.string() }))
    .output(TemplateResponseSchema),
  deleteV1AccountsAccountIdTemplatesTemplateId: oc
    .route({
      method: 'DELETE',
      path: '/v1/accounts/{accountId}/templates/{templateId}',
      tags: ['templates'],
      summary: 'Deletes a template',
      successDescription: 'successful operation',
    })
    .input(z.object({ accountId: z.string(), templateId: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() })),
  getV1AccountsAccountIdWebhooks: oc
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
    .output(WebhooksResponseSchema),
  postV1AccountsAccountIdWebhooks: oc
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
    .output(WebhookResponseSchema),
  deleteV1AccountsAccountIdWebhooksUrl: oc
    .route({
      method: 'DELETE',
      path: '/v1/accounts/{accountId}/webhooks/{url}',
      tags: ['webhooks'],
      summary: 'Unsubscribe to message events',
      description: 'Delete subscription for receiving notifications',
      successStatus: 204,
      successDescription: 'successful operation',
    })
    .input(z.object({ accountId: z.string(), url: z.string() })),
  postV1ToolsSharefile: oc
    .route({
      method: 'POST',
      path: '/v1/tools/sharefile',
      tags: ['tools'],
      summary:
        'Share file - use to host a file and generate a short link to be used directly in a message or as a link to media for a MMS',
      successDescription: 'successful operation',
    })
    .output(ShareFileResponseSchema),
}
