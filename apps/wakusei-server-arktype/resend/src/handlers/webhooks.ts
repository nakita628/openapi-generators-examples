import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CreateWebhookRequestSchema,
  CreateWebhookResponseSchema,
  DeleteWebhookResponseSchema,
  GetWebhookEventResponseSchema,
  GetWebhookResponseSchema,
  ListWebhookEventAttemptsResponseSchema,
  ListWebhookEventsResponseSchema,
  ListWebhooksResponseSchema,
  ReplayWebhookEventResponseSchema,
  RotateWebhookSigningSecretResponseSchema,
  UpdateWebhookResponseSchema,
} from '../components'

export const getWebhooks = os
  .route({
    method: 'GET',
    path: '/webhooks',
    tags: ['Webhooks'],
    summary: 'Retrieve a list of webhooks',
  })
  .input(
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'after?': type('string.uuid'),
      'before?': type('string.uuid'),
    }),
  )
  .output(ListWebhooksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooks = os
  .route({
    method: 'POST',
    path: '/webhooks',
    tags: ['Webhooks'],
    summary: 'Create a new webhook',
    successStatus: 201,
  })
  .input(CreateWebhookRequestSchema)
  .output(CreateWebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksWebhookId = os
  .route({
    method: 'GET',
    path: '/webhooks/{webhook_id}',
    tags: ['Webhooks'],
    summary: 'Retrieve a single webhook',
  })
  .input(type({ webhook_id: type('string.uuid') }))
  .output(GetWebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksWebhookId = os
  .route({
    method: 'DELETE',
    path: '/webhooks/{webhook_id}',
    tags: ['Webhooks'],
    summary: 'Remove an existing webhook',
  })
  .input(type({ webhook_id: type('string.uuid') }))
  .output(DeleteWebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWebhooksWebhookId = os
  .route({
    method: 'PATCH',
    path: '/webhooks/{webhook_id}',
    tags: ['Webhooks'],
    summary: 'Update an existing webhook',
  })
  .input(
    type({
      webhook_id: type('string.uuid'),
      'endpoint?': type('string').describe('The URL where webhook events will be sent.'),
      'events?': type('string[]')
        .and(type('unknown[] >= 1'))
        .describe('Array of event types to subscribe to.'),
      'status?': type("'enabled' | 'disabled'").describe('The status of the webhook.'),
    }),
  )
  .output(UpdateWebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksWebhookIdSigningSecretRotate = os
  .route({
    method: 'POST',
    path: '/webhooks/{webhook_id}/signing-secret/rotate',
    tags: ['Webhooks'],
    summary: 'Rotate a webhook signing secret',
    description:
      'Generates a new signing secret for the webhook and returns it. Payloads delivered after the rotation are signed with the new secret. The previous secret keeps verifying payloads for 24 hours, so both secrets are accepted during that window. A webhook that does not exist or was removed returns a 404 not_found.',
  })
  .input(type({ webhook_id: type('string.uuid') }))
  .output(RotateWebhookSigningSecretResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksWebhookIdEvents = os
  .route({
    method: 'GET',
    path: '/webhooks/{webhook_id}/events',
    tags: ['Webhooks'],
    summary: 'Retrieve a list of webhook events',
  })
  .input(
    type({
      webhook_id: type('string.uuid'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': type('string'),
    }),
  )
  .output(ListWebhookEventsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksWebhookIdEventsEventId = os
  .route({
    method: 'GET',
    path: '/webhooks/{webhook_id}/events/{event_id}',
    tags: ['Webhooks'],
    summary: 'Retrieve a single webhook event',
  })
  .input(type({ webhook_id: type('string.uuid'), event_id: type('string') }))
  .output(GetWebhookEventResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhooksWebhookIdEventsEventIdReplay = os
  .route({
    method: 'POST',
    path: '/webhooks/{webhook_id}/events/{event_id}/replay',
    tags: ['Webhooks'],
    summary: 'Replay a webhook event',
    description:
      'Queues one more delivery of the event to the webhook. The event must be retrievable through the get event endpoint and the webhook must be enabled; a disabled webhook returns a 422 validation_error. A manual replay does not schedule automatic retries.',
  })
  .input(type({ webhook_id: type('string.uuid'), event_id: type('string') }))
  .output(ReplayWebhookEventResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhooksWebhookIdEventsEventIdAttempts = os
  .route({
    method: 'GET',
    path: '/webhooks/{webhook_id}/events/{event_id}/attempts',
    tags: ['Webhooks'],
    summary: 'Retrieve a list of webhook event attempts',
  })
  .input(
    type({
      webhook_id: type('string.uuid'),
      event_id: type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 100'),
      'after?': type('string'),
    }),
  )
  .output(ListWebhookEventAttemptsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
