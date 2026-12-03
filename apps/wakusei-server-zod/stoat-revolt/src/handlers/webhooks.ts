import { os } from '@orpc/server'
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

export const deleteWebhooksWebhookIdTokenMessageId = os
  .route({
    method: 'DELETE',
    path: '/webhooks/{webhook_id}/{token}/{message_id}',
    tags: ['Webhooks'],
    summary: 'Deletes a webhook message',
    description: 'Deletes a message sent by a webhook',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ webhook_id: IdSchema, token: z.string(), message_id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWebhooksWebhookIdTokenMessageId = os
  .route({
    method: 'PATCH',
    path: '/webhooks/{webhook_id}/{token}/{message_id}',
    tags: ['Webhooks'],
    summary: 'Edits a webhook message',
    description: 'Edits a message sent by a webhook',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksWebhookIdToken = os
  .route({
    method: 'GET',
    path: '/webhooks/{webhook_id}/{token}',
    tags: ['Webhooks'],
    summary: 'Gets a webhook',
    description: 'Gets a webhook with a token',
  })
  .input(z.object({ webhook_id: IdSchema, token: z.string() }))
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksWebhookIdToken = os
  .route({
    method: 'POST',
    path: '/webhooks/{webhook_id}/{token}',
    tags: ['Webhooks'],
    summary: 'Executes a webhook',
    description: 'Executes a webhook and sends a message',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksWebhookIdToken = os
  .route({
    method: 'DELETE',
    path: '/webhooks/{webhook_id}/{token}',
    tags: ['Webhooks'],
    summary: 'Deletes a webhook',
    description: 'Deletes a webhook with a token',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ webhook_id: IdSchema, token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWebhooksWebhookIdToken = os
  .route({
    method: 'PATCH',
    path: '/webhooks/{webhook_id}/{token}',
    tags: ['Webhooks'],
    summary: 'Edits a webhook',
    description: 'Edits a webhook with a token',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksWebhookId = os
  .route({
    method: 'GET',
    path: '/webhooks/{webhook_id}',
    tags: ['Webhooks'],
    summary: 'Gets a webhook',
    description: 'Gets a webhook',
  })
  .input(z.object({ webhook_id: IdSchema }))
  .output(ResponseWebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksWebhookId = os
  .route({
    method: 'DELETE',
    path: '/webhooks/{webhook_id}',
    tags: ['Webhooks'],
    summary: 'Deletes a webhook',
    description: 'Deletes a webhook',
    successStatus: 204,
    successDescription: 'Success',
  })
  .input(z.object({ webhook_id: IdSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWebhooksWebhookId = os
  .route({
    method: 'PATCH',
    path: '/webhooks/{webhook_id}',
    tags: ['Webhooks'],
    summary: 'Edits a webhook',
    description: 'Edits a webhook',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksWebhookIdTokenGithub = os
  .route({
    method: 'POST',
    path: '/webhooks/{webhook_id}/{token}/github',
    tags: ['Webhooks'],
    summary: 'Executes a webhook specific to github',
    description:
      'Executes a webhook specific to github and sends a message containing the relevant info about the event',
  })
  .input(z.object({ webhook_id: IdSchema, token: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
