import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  FieldsWebhookSchema,
  IdSchema,
  InteractionsSchema,
  MasqueradeSchema,
  MessageSchema,
  ReplyIntentSchema,
  ResponseWebhookSchema,
  SendableEmbedSchema,
  WebhookSchema,
} from '../components'

const t = initTRPC.create()

export const webhooksRouter = t.router({
  deleteWebhooksWebhookIdTokenMessageId: t.procedure
    .input(z.object({ webhook_id: IdSchema, token: z.string(), message_id: IdSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebhooksWebhookIdTokenMessageId: t.procedure
    .input(
      z.object({
        webhook_id: IdSchema,
        token: z.string(),
        message_id: IdSchema,
        content: z
          .string()
          .min(1)
          .nullable()
          .meta({ description: 'New message content' })
          .exactOptional(),
        embeds: z
          .array(SendableEmbedSchema)
          .min(0)
          .max(10)
          .nullable()
          .meta({ description: 'Embeds to include in the message' })
          .exactOptional(),
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookIdToken: t.procedure
    .input(z.object({ webhook_id: IdSchema, token: z.string() }))
    .output(WebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksWebhookIdToken: t.procedure
    .input(
      z.object({
        webhook_id: IdSchema,
        token: z.string(),
        nonce: z
          .string()
          .min(1)
          .max(64)
          .nullable()
          .meta({
            description:
              'Unique token to prevent duplicate message sending\n\n**This is deprecated and replaced by `Idempotency-Key`!**',
          })
          .exactOptional(),
        content: z
          .string()
          .min(0)
          .nullable()
          .meta({ description: 'Message content to send' })
          .exactOptional(),
        attachments: z
          .array(z.string())
          .nullable()
          .meta({ description: 'Attachments to include in message' })
          .exactOptional(),
        replies: z
          .array(ReplyIntentSchema)
          .nullable()
          .meta({ description: 'Messages to reply to' })
          .exactOptional(),
        embeds: z
          .array(SendableEmbedSchema)
          .nullable()
          .meta({
            description:
              'Embeds to include in message\n\nText embed content contributes to the content length cap',
          })
          .exactOptional(),
        masquerade: MasqueradeSchema.nullable()
          .meta({ description: 'Masquerade to apply to this message' })
          .exactOptional(),
        interactions: InteractionsSchema.nullable()
          .meta({ description: 'Information about how this message should be interacted with' })
          .exactOptional(),
        flags: z
          .uint32()
          .min(0)
          .nullable()
          .meta({
            description:
              'Bitfield of message flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.MessageFlags.html',
          })
          .exactOptional(),
      }),
    )
    .output(MessageSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookIdToken: t.procedure
    .input(z.object({ webhook_id: IdSchema, token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchWebhooksWebhookIdToken: t.procedure
    .input(
      z.object({
        webhook_id: IdSchema,
        token: z.string(),
        name: z
          .string()
          .min(1)
          .max(32)
          .nullable()
          .meta({ description: 'Webhook name' })
          .exactOptional(),
        avatar: z
          .string()
          .min(1)
          .max(128)
          .nullable()
          .meta({ description: 'Avatar ID' })
          .exactOptional(),
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.uint64().min(0n))
          .nullable()
          .meta({ description: 'Webhook permissions' })
          .exactOptional(),
        remove: z
          .array(FieldsWebhookSchema)
          .default([])
          .meta({ description: 'Fields to remove from webhook' })
          .exactOptional(),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWebhooksWebhookId: t.procedure
    .input(z.object({ webhook_id: IdSchema }))
    .output(ResponseWebhookSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteWebhooksWebhookId: t.procedure.input(z.object({ webhook_id: IdSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchWebhooksWebhookId: t.procedure
    .input(
      z.object({
        webhook_id: IdSchema,
        name: z
          .string()
          .min(1)
          .max(32)
          .nullable()
          .meta({ description: 'Webhook name' })
          .exactOptional(),
        avatar: z
          .string()
          .min(1)
          .max(128)
          .nullable()
          .meta({ description: 'Avatar ID' })
          .exactOptional(),
        permissions: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.uint64().min(0n))
          .nullable()
          .meta({ description: 'Webhook permissions' })
          .exactOptional(),
        remove: z
          .array(FieldsWebhookSchema)
          .default([])
          .meta({ description: 'Fields to remove from webhook' })
          .exactOptional(),
      }),
    )
    .output(WebhookSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWebhooksWebhookIdTokenGithub: t.procedure
    .input(z.object({ webhook_id: IdSchema, token: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
