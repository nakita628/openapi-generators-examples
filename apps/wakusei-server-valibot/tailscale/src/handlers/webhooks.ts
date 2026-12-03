import { os } from '@orpc/server'
import * as v from 'valibot'
import { SubscriptionsSchema, WebhookSchema } from '../components'

export const getWebhooksEndpointId = os
  .route({
    method: 'GET',
    path: '/webhooks/{endpointId}',
    tags: ['Webhooks'],
    summary: 'Get webhook',
    description: 'Retrieve a specific webhook.\n\nOAuth Scope: `webhooks:read`.\n',
    successDescription: 'Successful operation.',
  })
  .input(v.object({ endpointId: v.string() }))
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksEndpointId = os
  .route({
    method: 'DELETE',
    path: '/webhooks/{endpointId}',
    tags: ['Webhooks'],
    summary: 'Delete webhook',
    description: 'Delete a specific webhook.\n\nOAuth Scope: `webhooks`.\n',
    successDescription: 'Successful operation.',
  })
  .input(v.object({ endpointId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWebhooksEndpointId = os
  .route({
    method: 'PATCH',
    path: '/webhooks/{endpointId}',
    tags: ['Webhooks'],
    summary: 'Update webhook',
    description: 'Update a specific webhook.\n\nOAuth Scope: `webhooks`.\n',
    successDescription: 'Successful operation.',
  })
  .input(v.object({ endpointId: v.string(), subscriptions: v.optional(SubscriptionsSchema) }))
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksEndpointIdTest = os
  .route({
    method: 'POST',
    path: '/webhooks/{endpointId}/test',
    tags: ['Webhooks'],
    summary: 'Test a webhook',
    description:
      'Test a specific webhook by sending out a test event to the endpoint URL.\nThis endpoint queues the event which is sent out asynchronously.\n\nIf your webhook is configured correctly, within a few seconds your webhook endpoint should receive an event with type of "test".\n\nOAuth Scope: `webhooks`.\n',
    successStatus: 202,
    successDescription: 'Successfully queued test event.',
  })
  .input(v.object({ endpointId: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksEndpointIdRotate = os
  .route({
    method: 'POST',
    path: '/webhooks/{endpointId}/rotate',
    tags: ['Webhooks'],
    summary: 'Rotate webhook secret',
    description:
      'Rotate and generate a new secret for a specific webhook.\n\nThis secret is used for generating the `Tailscale-Webhook-Signature` header in requests sent to the endpoint URL.\nLearn more about [verifying webhook event signatures](/docs/features/webhooks#verifying-an-event-signature).\n\nOAuth Scope: `webhooks`.\n',
    successDescription: 'Successful operation.',
  })
  .input(v.object({ endpointId: v.string() }))
  .output(WebhookSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
