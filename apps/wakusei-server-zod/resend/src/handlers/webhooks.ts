import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      after: z.uuid().exactOptional(),
      before: z.uuid().exactOptional(),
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
  .input(z.object({ webhook_id: z.uuid() }))
  .output(GetWebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhooksWebhookId = os
  .route({
    method: 'DELETE',
    path: '/webhooks/{webhook_id}',
    tags: ['Webhooks'],
    summary: 'Remove an existing webhook',
  })
  .input(z.object({ webhook_id: z.uuid() }))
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
    z.object({
      webhook_id: z.uuid(),
      endpoint: z
        .string()
        .meta({
          description: 'The URL where webhook events will be sent.',
          examples: ['https://webhook.example.com/new-handler'],
        })
        .exactOptional(),
      events: z
        .array(z.string())
        .min(1)
        .meta({
          description: 'Array of event types to subscribe to.',
          examples: [['email.sent', 'email.delivered']],
        })
        .exactOptional(),
      status: z
        .enum(['enabled', 'disabled'])
        .meta({ description: 'The status of the webhook.', examples: ['enabled'] })
        .exactOptional(),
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
  .input(z.object({ webhook_id: z.uuid() }))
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
    z.object({
      webhook_id: z.uuid(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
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
  .input(z.object({ webhook_id: z.uuid(), event_id: z.string() }))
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
  .input(z.object({ webhook_id: z.uuid(), event_id: z.string() }))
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
    z.object({
      webhook_id: z.uuid(),
      event_id: z.string(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(100),
        )
        .exactOptional(),
      after: z.string().exactOptional(),
    }),
  )
  .output(ListWebhookEventAttemptsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
