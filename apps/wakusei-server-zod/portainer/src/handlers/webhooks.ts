import { os } from '@orpc/server'
import * as z from 'zod'
import { PortainerWebhookSchema, WebhooksWebhookCreatePayloadSchema } from '../components'

export const getWebhooks = os
  .route({
    method: 'GET',
    path: '/webhooks',
    tags: ['webhooks'],
    summary: 'List webhooks',
    description: '**Access policy**: authenticated',
  })
  .input(z.object({ filters: z.string().exactOptional() }))
  .output(z.array(PortainerWebhookSchema))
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
  .input(z.object({ id: z.string() }))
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
      RegistryID: z.int().exactOptional(),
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
    z.object({
      id: z.preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
