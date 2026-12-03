import { os } from '@orpc/server'
import { type } from 'arktype'
import { PortainerWebhookSchema, WebhooksWebhookCreatePayloadSchema } from '../components'

export const getWebhooks = os
  .route({
    method: 'GET',
    path: '/webhooks',
    tags: ['webhooks'],
    summary: 'List webhooks',
    description: '**Access policy**: authenticated',
  })
  .input(type({ 'filters?': type('string') }))
  .output(type(PortainerWebhookSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooks = os
  .route({
    method: 'POST',
    path: '/webhooks',
    tags: ['webhooks'],
    summary: 'Create a webhook',
    description: '**Access policy**: authenticated',
  })
  .input(WebhooksWebhookCreatePayloadSchema)
  .output(PortainerWebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksId = os
  .route({
    method: 'POST',
    path: '/webhooks/{id}',
    tags: ['webhooks'],
    summary: 'Execute a webhook',
    description:
      'Acts on a passed in token UUID to restart the docker service\n**Access policy**: public',
    successStatus: 202,
    successDescription: 'Webhook executed',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWebhooksId = os
  .route({
    method: 'PUT',
    path: '/webhooks/{id}',
    tags: ['webhooks'],
    summary: 'Update a webhook',
    description: '**Access policy**: authenticated',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'RegistryID?': type('number.integer'),
    }),
  )
  .output(PortainerWebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksId = os
  .route({
    method: 'DELETE',
    path: '/webhooks/{id}',
    tags: ['webhooks'],
    summary: 'Delete a webhook',
    description: '**Access policy**: authenticated',
    successStatus: 202,
    successDescription: 'Webhook deleted',
  })
  .input(
    type({
      id: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
