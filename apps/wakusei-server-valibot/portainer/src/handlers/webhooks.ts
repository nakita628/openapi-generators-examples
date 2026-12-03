import { os } from '@orpc/server'
import * as v from 'valibot'
import { PortainerWebhookSchema, WebhooksWebhookCreatePayloadSchema } from '../components'

export const getWebhooks = os
  .route({
    method: 'GET',
    path: '/webhooks',
    tags: ['webhooks'],
    summary: 'List webhooks',
    description: '**Access policy**: authenticated',
  })
  .input(v.object({ filters: v.optional(v.string()) }))
  .output(v.array(PortainerWebhookSchema))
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
  .input(v.object({ id: v.string() }))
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      RegistryID: v.optional(v.pipe(v.number(), v.integer())),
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
