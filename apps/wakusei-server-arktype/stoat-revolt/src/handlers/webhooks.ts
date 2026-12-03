import { os } from '@orpc/server'
import { type } from 'arktype'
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
  .input(type({ webhook_id: IdSchema, token: type('string'), message_id: IdSchema }))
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
    type({
      webhook_id: IdSchema,
      token: type('string'),
      message_id: IdSchema,
      'content?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
      )
        .or('null')
        .describe('New message content'),
      'embeds?': type(type(type(SendableEmbedSchema).array()).and(type('0 <= unknown[] <= 10')))
        .or('null')
        .describe('Embeds to include in the message'),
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
  .input(type({ webhook_id: IdSchema, token: type('string') }))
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
    type({
      webhook_id: IdSchema,
      token: type('string'),
      'nonce?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
      )
        .or('null')
        .describe(
          'Unique token to prevent duplicate message sending\n\n**This is deprecated and replaced by `Idempotency-Key`!**',
        ),
      'content?': type(
        type('string').narrow(
          (data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'),
        ),
      )
        .or('null')
        .describe('Message content to send'),
      'attachments?': type('string[] | null').describe('Attachments to include in message'),
      'replies?': type(type(ReplyIntentSchema).array()).or('null').describe('Messages to reply to'),
      'embeds?': type(type(SendableEmbedSchema).array())
        .or('null')
        .describe(
          'Embeds to include in message\n\nText embed content contributes to the content length cap',
        ),
      'masquerade?': type(MasqueradeSchema)
        .or('null')
        .describe('Masquerade to apply to this message'),
      'interactions?': type(InteractionsSchema)
        .or('null')
        .describe('Information about how this message should be interacted with'),
      'flags?': type(
        'number.integer >= 0 & number.integer <= 4294967295 & number.integer >= 0 | null',
      ).describe(
        'Bitfield of message flags\n\nhttps://docs.rs/revolt-models/latest/revolt_models/v0/enum.MessageFlags.html',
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
  .input(type({ webhook_id: IdSchema, token: type('string') }))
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
    type({
      webhook_id: IdSchema,
      token: type('string'),
      'name?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      )
        .or('null')
        .describe('Webhook name'),
      'avatar?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      )
        .or('null')
        .describe('Avatar ID'),
      'permissions?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      )
        .or('null')
        .describe('Webhook permissions'),
      'remove?': type(FieldsWebhookSchema).array().describe('Fields to remove from webhook'),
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
  .input(type({ webhook_id: IdSchema }))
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
  .input(type({ webhook_id: IdSchema }))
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
    type({
      webhook_id: IdSchema,
      'name?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 32 || ctx.mustBe('at most 32 characters')),
      )
        .or('null')
        .describe('Webhook name'),
      'avatar?': type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 128 || ctx.mustBe('at most 128 characters')),
      )
        .or('null')
        .describe('Avatar ID'),
      'permissions?': type(
        type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) => (data >= 0n && data <= 18446744073709551615n) || ctx.mustBe('a uint64'),
          )
          .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      )
        .or('null')
        .describe('Webhook permissions'),
      'remove?': type(FieldsWebhookSchema).array().describe('Fields to remove from webhook'),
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
  .input(type({ webhook_id: IdSchema, token: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
