import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v1Router = t.router({
  getV1AccountsAccountIdCampaigns: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdCampaigns: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdCampaignsCampaignId: t.procedure
    .input(v.object({ accountId: v.string(), campaignId: v.string() }))
    .output(CampaignResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountsAccountIdCampaignsCampaignId: t.procedure
    .input(v.object({ accountId: v.string(), campaignId: v.string() }))
    .output(CampaignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdCampaignsCampaignId: t.procedure
    .input(v.object({ accountId: v.string(), campaignId: v.string() }))
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdContacts: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdContacts: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        mergeStrategy: v.optional(v.picklist(['append', 'core', 'remove'])),
        body: ContactRequestSchema,
      }),
    )
    .output(v.union([ContactsResponseSchema, ContactUploadResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdContactsContactId: t.procedure
    .input(v.object({ accountId: v.string(), contactId: v.string() }))
    .output(ContactResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountsAccountIdContactsContactId: t.procedure
    .input(v.object({ accountId: v.string(), contactId: v.string() }))
    .output(ContactResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdContactsContactId: t.procedure
    .input(v.object({ accountId: v.string(), contactId: v.string() }))
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdConversations: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdConversationsConversationId: t.procedure
    .input(v.object({ accountId: v.string(), conversationId: v.string() }))
    .output(ConversationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountsAccountIdConversationsConversationIdClose: t.procedure
    .input(v.object({ accountId: v.string(), conversationId: v.string() }))
    .output(ConversationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdMessages: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdMessages: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        contacts: v.optional(v.array(ContactRequestSchema)),
        conversationStrategy: v.optional(v.string()),
        conversations: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('List of conversation ids to send messages to'),
          ),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdMessagesMessageId: t.procedure
    .input(v.object({ accountId: v.string(), messageId: v.string() }))
    .output(MessageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTemplates: t.procedure
    .input(
      v.object({
        accountId: v.string(),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
        ),
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdTemplates: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTemplatesTemplateId: t.procedure
    .input(v.object({ accountId: v.string(), templateId: v.string() }))
    .output(TemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountsAccountIdTemplatesTemplateId: t.procedure
    .input(v.object({ accountId: v.string(), templateId: v.string() }))
    .output(TemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdTemplatesTemplateId: t.procedure
    .input(v.object({ accountId: v.string(), templateId: v.string() }))
    .output(v.partial(v.object({ success: v.boolean() })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdWebhooks: t.procedure
    .input(v.object({ accountId: v.string() }))
    .output(WebhooksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdWebhooks: t.procedure
    .input(
      v.pipe(
        v.looseObject({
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
        v.check((input) => ['callbackUrl'].every((key) => key in input)),
      ),
    )
    .output(WebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdWebhooksUrl: t.procedure
    .input(v.object({ accountId: v.string(), url: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ToolsSharefile: t.procedure.output(ShareFileResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
