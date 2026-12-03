import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ webhook_id: IdSchema, token: v.string(), message_id: IdSchema }))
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
    v.object({
      webhook_id: IdSchema,
      token: v.string(),
      message_id: IdSchema,
      content: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
          v.description('New message content'),
        ),
      ),
      embeds: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.array(SendableEmbedSchema), v.minLength(0), v.maxLength(10))),
          v.description('Embeds to include in the message'),
        ),
      ),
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
  .input(v.object({ webhook_id: IdSchema, token: v.string() }))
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
    v.object({
      webhook_id: IdSchema,
      token: v.string(),
      nonce: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64))),
          v.description(
            'Unique token to prevent duplicate message sending\n\n**This is deprecated and replaced by `Idempotency-Key`!**',
          ),
        ),
      ),
      content: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(0))),
          v.description('Message content to send'),
        ),
      ),
      attachments: v.optional(
        v.pipe(v.nullable(v.array(v.string())), v.description('Attachments to include in message')),
      ),
      replies: v.optional(
        v.pipe(v.nullable(v.array(ReplyIntentSchema)), v.description('Messages to reply to')),
      ),
      embeds: v.optional(
        v.pipe(
          v.nullable(v.array(SendableEmbedSchema)),
          v.description(
            'Embeds to include in message\n\nText embed content contributes to the content length cap',
          ),
        ),
      ),
      masquerade: v.optional(
        v.pipe(v.nullable(MasqueradeSchema), v.description('Masquerade to apply to this message')),
      ),
      interactions: v.optional(
        v.pipe(
          v.nullable(InteractionsSchema),
          v.description('Information about how this message should be interacted with'),
        ),
      ),
      flags: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(v.number(), v.integer(), v.minValue(0), v.maxValue(4294967295), v.minValue(0)),
          ),
          v.description(
            'Bitfield of message flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.MessageFlags.html',
          ),
        ),
      ),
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
  .input(v.object({ webhook_id: IdSchema, token: v.string() }))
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
    v.object({
      webhook_id: IdSchema,
      token: v.string(),
      name: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
          v.description('Webhook name'),
        ),
      ),
      avatar: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
          v.description('Avatar ID'),
        ),
      ),
      permissions: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(0n),
            ),
          ),
          v.description('Webhook permissions'),
        ),
      ),
      remove: v.optional(
        v.pipe(
          v.optional(v.array(FieldsWebhookSchema), []),
          v.description('Fields to remove from webhook'),
        ),
      ),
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
  .input(v.object({ webhook_id: IdSchema }))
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
  .input(v.object({ webhook_id: IdSchema }))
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
    v.object({
      webhook_id: IdSchema,
      name: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(32))),
          v.description('Webhook name'),
        ),
      ),
      avatar: v.optional(
        v.pipe(
          v.nullable(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(128))),
          v.description('Avatar ID'),
        ),
      ),
      permissions: v.optional(
        v.pipe(
          v.nullable(
            v.pipe(
              v.union([
                v.bigint(),
                v.pipe(v.number(), v.integer()),
                v.pipe(v.string(), v.regex(/^-?\d+$/)),
              ]),
              v.transform((input) => BigInt(input)),
              v.minValue(0n),
              v.maxValue(18446744073709551615n),
              v.minValue(0n),
            ),
          ),
          v.description('Webhook permissions'),
        ),
      ),
      remove: v.optional(
        v.pipe(
          v.optional(v.array(FieldsWebhookSchema), []),
          v.description('Fields to remove from webhook'),
        ),
      ),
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
  .input(v.object({ webhook_id: IdSchema, token: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
