import { os } from '@orpc/server'
import * as z from 'zod'
import { WebhookBaseInfoSchema, WebhookInfoSchema } from '../components'

export const getWebhooks = os
  .route({
    method: 'GET',
    path: '/webhooks',
    tags: ['Webhooks'],
    summary: 'Get Webhooks',
    description: 'Returns a collection of defined outbound webhooks in the system.',
    successDescription:
      'Request was successful and response body contains information about all outbound webhooks in the subscription.',
  })
  .input(z.object({ teamId: z.string().exactOptional() }))
  .output(z.array(WebhookInfoSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooks = os
  .route({
    method: 'POST',
    path: '/webhooks',
    tags: ['Webhooks'],
    summary: 'Create Webhook',
    description: 'Creates a new outbound webhook that will be notified when certain events occur.',
    successStatus: 201,
    successDescription:
      'Action was successful and response contains the id of the newly created webhook.',
  })
  .input(WebhookBaseInfoSchema)
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksWebhookId = os
  .route({
    method: 'GET',
    path: '/webhooks/{webhookId}',
    tags: ['Webhooks'],
    summary: 'Get Webhook by Id',
    description: 'Returns information of the webhook specified by the passed id.',
    successDescription:
      'Request was successful and response body contains information about the requested webhook.',
  })
  .input(z.object({ webhookId: z.string() }))
  .output(z.string())
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putWebhooksWebhookId = os
  .route({
    method: 'PUT',
    path: '/webhooks/{webhookId}',
    tags: ['Webhooks'],
    summary: 'Update Webhook by Id',
    description: 'Updates the specified webhook.',
    successDescription:
      'Update was successful and response body contains the updated webhook details.',
  })
  .input(
    z.object({
      webhookId: z.string(),
      externalAddress: z.string().nullable().exactOptional(),
      name: z.string().nullable().exactOptional(),
      teamId: z.string().nullable().exactOptional(),
    }),
  )
  .output(WebhookInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksWebhookId = os
  .route({
    method: 'DELETE',
    path: '/webhooks/{webhookId}',
    tags: ['Webhooks'],
    summary: 'Delete Webhook by Id',
    description: 'Deletes the specified webhook so that it will no longer be notified.',
    successDescription: 'Webhook was successfully deleted.',
  })
  .input(z.object({ webhookId: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksWebhookIdDisable = os
  .route({
    method: 'POST',
    path: '/webhooks/{webhookId}/disable',
    tags: ['Webhooks'],
    summary: 'Ability to enable a webHook.',
    successDescription: 'Disable was successful and response body contains the webhook details.',
  })
  .input(z.object({ webhookId: z.string() }))
  .output(WebhookInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksWebhookIdEnable = os
  .route({
    method: 'POST',
    path: '/webhooks/{webhookId}/enable',
    tags: ['Webhooks'],
    summary: 'Ability to disable a webHook.',
    successDescription: 'Success',
  })
  .input(z.object({ webhookId: z.string() }))
  .output(WebhookInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
