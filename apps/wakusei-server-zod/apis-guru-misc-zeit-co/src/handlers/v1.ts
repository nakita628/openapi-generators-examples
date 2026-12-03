import { os } from '@orpc/server'
import * as z from 'zod'
import { WebhookSchema } from '../components'

export const getV1IntegrationsWebhooks = os
  .route({
    method: 'GET',
    path: '/v1/integrations/webhooks',
    tags: ['webhooks'],
    summary: 'Get a list of existent webhooks',
  })
  .input(z.object({ teamId: z.string().exactOptional() }))
  .output(
    z.array(WebhookSchema).meta({ description: 'An Array of webhooks for the given account' }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postV1IntegrationsWebhooks = os
  .route({
    method: 'POST',
    path: '/v1/integrations/webhooks',
    tags: ['webhooks'],
    summary: 'Create a new webhook',
    successStatus: 201,
  })
  .input(
    z.object({
      teamId: z.string().exactOptional(),
      name: z.string().meta({ description: 'A name to assign to the webhook' }),
      url: z.string().meta({ description: 'The URL ZEIT will post to when events happen' }),
    }),
  )
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteV1IntegrationsWebhooksId = os
  .route({
    method: 'DELETE',
    path: '/v1/integrations/webhooks/:id',
    tags: ['webhooks'],
    summary: 'Remove a webhook by id',
    successStatus: 204,
  })
  .input(z.object({ teamId: z.string().exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
