import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const v1Router = t.router({
  getV1AccountsAccountIdCampaigns: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(100n))
          .exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(CampaignsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdCampaigns: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdCampaignsCampaignId: t.procedure
    .input(z.object({ accountId: z.string(), campaignId: z.string() }))
    .output(CampaignResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountsAccountIdCampaignsCampaignId: t.procedure
    .input(z.object({ accountId: z.string(), campaignId: z.string() }))
    .output(CampaignResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdCampaignsCampaignId: t.procedure
    .input(z.object({ accountId: z.string(), campaignId: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdContacts: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(100n))
          .exactOptional(),
        firstName: z.string().exactOptional(),
        lastName: z.string().exactOptional(),
        mobile: z.string().exactOptional(),
        email: z.string().exactOptional(),
        tags: z.string().exactOptional(),
      }),
    )
    .output(ContactsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdContacts: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        mergeStrategy: z.enum(['append', 'core', 'remove']).exactOptional(),
        body: ContactRequestSchema,
      }),
    )
    .output(z.xor([ContactsResponseSchema, ContactUploadResponseSchema]))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdContactsContactId: t.procedure
    .input(z.object({ accountId: z.string(), contactId: z.string() }))
    .output(ContactResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountsAccountIdContactsContactId: t.procedure
    .input(z.object({ accountId: z.string(), contactId: z.string() }))
    .output(ContactResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdContactsContactId: t.procedure
    .input(z.object({ accountId: z.string(), contactId: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdConversations: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(100n))
          .exactOptional(),
      }),
    )
    .output(ConversationsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdConversationsConversationId: t.procedure
    .input(z.object({ accountId: z.string(), conversationId: z.string() }))
    .output(ConversationResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountsAccountIdConversationsConversationIdClose: t.procedure
    .input(z.object({ accountId: z.string(), conversationId: z.string() }))
    .output(ConversationResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdMessages: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(100n))
          .exactOptional(),
        contactId: z.string().exactOptional(),
        conversationId: z.string().exactOptional(),
      }),
    )
    .output(MessagesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdMessages: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdMessagesMessageId: t.procedure
    .input(z.object({ accountId: z.string(), messageId: z.string() }))
    .output(MessageResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTemplates: t.procedure
    .input(
      z.object({
        accountId: z.string(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(1n).max(100n))
          .exactOptional(),
        name: z.string().exactOptional(),
      }),
    )
    .output(TemplatesResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdTemplates: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdTemplatesTemplateId: t.procedure
    .input(z.object({ accountId: z.string(), templateId: z.string() }))
    .output(TemplateResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putV1AccountsAccountIdTemplatesTemplateId: t.procedure
    .input(z.object({ accountId: z.string(), templateId: z.string() }))
    .output(TemplateResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdTemplatesTemplateId: t.procedure
    .input(z.object({ accountId: z.string(), templateId: z.string() }))
    .output(z.object({ success: z.boolean().exactOptional() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getV1AccountsAccountIdWebhooks: t.procedure
    .input(z.object({ accountId: z.string() }))
    .output(WebhooksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1AccountsAccountIdWebhooks: t.procedure
    .input(
      z
        .looseObject({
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
        })
        .refine((val) => ['callbackUrl'].every((key) => key in val)),
    )
    .output(WebhookResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteV1AccountsAccountIdWebhooksUrl: t.procedure
    .input(z.object({ accountId: z.string(), url: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postV1ToolsSharefile: t.procedure.output(ShareFileResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
