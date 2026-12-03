import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(16384))),
      callbackURL: v.pipe(v.string(), v.url()),
      idModel: TrelloIDSchema,
      active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .input(v.object({ id: TrelloIDSchema }))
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
    v.object({
      id: TrelloIDSchema,
      description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(16384))),
      callbackURL: v.optional(v.pipe(v.string(), v.url())),
      idModel: v.optional(TrelloIDSchema),
      active: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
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
  .input(v.object({ id: TrelloIDSchema }))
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
    v.object({
      id: TrelloIDSchema,
      field: v.picklist([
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
