import { os } from '@orpc/server'
import { type } from 'arktype'
import { WebhookSchema } from '../components'

export const getV1IntegrationsWebhooks = os
  .route({
    method: 'GET',
    path: '/v1/integrations/webhooks',
    tags: ['webhooks'],
    summary: 'Get a list of existent webhooks',
  })
  .input(type({ 'teamId?': type('string') }))
  .output(type(WebhookSchema).array().describe('An Array of webhooks for the given account'))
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
    type({
      'teamId?': type('string'),
      name: type('string').describe('A name to assign to the webhook'),
      url: type('string').describe('The URL ZEIT will post to when events happen'),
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
  .input(type({ 'teamId?': type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
