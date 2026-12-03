import { os } from '@orpc/server'
import * as z from 'zod'
import { TrelloIDSchema, WebhookSchema } from '../components'

export const postWebhooks = os
  .route({
    method: 'POST',
    path: '/webhooks/',
    summary: 'Create a Webhook',
    description: 'Create a new webhook.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      description: z.string().min(0).max(16384).exactOptional(),
      callbackURL: z.url(),
      idModel: TrelloIDSchema,
      active: z.stringbool().exactOptional(),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksId = os
  .route({
    method: 'GET',
    path: '/webhooks/{id}',
    summary: 'Get a Webhook',
    description:
      "Get a webhook by ID. You must use the token query parameter and pass in the token the webhook was created under, or else you will encounter a 'webhook does not belong to token' error.",
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWebhooksId = os
  .route({
    method: 'PUT',
    path: '/webhooks/{id}',
    summary: 'Update a Webhook',
    description: 'Update a webhook by ID.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      description: z.string().min(0).max(16384).exactOptional(),
      callbackURL: z.url().exactOptional(),
      idModel: TrelloIDSchema.exactOptional(),
      active: z.stringbool().exactOptional(),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksId = os
  .route({
    method: 'DELETE',
    path: '/webhooks/{id}',
    summary: 'Delete a Webhook',
    description: 'Delete a webhook by ID.',
    successDescription: 'Success',
  })
  .input(z.object({ id: TrelloIDSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksIdField = os
  .route({
    method: 'GET',
    path: '/webhooks/{id}/{field}',
    summary: 'Get a field on a Webhook',
    description: 'Get a field on a Webhook',
    successDescription: 'Success',
  })
  .input(
    z.object({
      id: TrelloIDSchema,
      field: z.enum([
        'active',
        'callbackURL',
        'description',
        'idModel',
        'consecutiveFailures',
        'firstConsecutiveFailDate',
      ]),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
