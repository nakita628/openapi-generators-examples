import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters')),
      callbackURL: type('string.url'),
      idModel: TrelloIDSchema,
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ id: TrelloIDSchema }))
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
    type({
      id: TrelloIDSchema,
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters')),
      'callbackURL?': type('string.url'),
      'idModel?': TrelloIDSchema,
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
  .input(type({ id: TrelloIDSchema }))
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
    type({
      id: TrelloIDSchema,
      field: type(
        "'active' | 'callbackURL' | 'description' | 'idModel' | 'consecutiveFailures' | 'firstConsecutiveFailDate'",
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
