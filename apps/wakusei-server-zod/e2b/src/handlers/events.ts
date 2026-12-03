import { os } from '@orpc/server'
import * as z from 'zod'
import {
  SandboxEventSchema,
  WebhookCreateSchema,
  WebhookCreationSchema,
  WebhookDeliveriesListPayloadSchema,
  WebhookDeliveryStatsSchema,
  WebhookDetailSchema,
} from '../components'

export const getEventsSandboxesSandboxID = os
  .route({
    method: 'GET',
    path: '/events/sandboxes/{sandboxID}',
    tags: ['events'],
    description: 'Get sandbox events',
    successDescription: 'Successfully returned the sandbox events',
  })
  .input(
    z.object({
      sandboxID: z.string(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(10)
        .exactOptional(),
      orderAsc: z.stringbool().default(false).exactOptional(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(SandboxEventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsSandboxes = os
  .route({
    method: 'GET',
    path: '/events/sandboxes',
    tags: ['events'],
    description: 'Get all sandbox events for the team associated with the API key',
    successDescription: 'Successfully returned the sandbox events',
  })
  .input(
    z.object({
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(0),
        )
        .default(0)
        .exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(10)
        .exactOptional(),
      orderAsc: z.stringbool().default(false).exactOptional(),
      types: z
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(SandboxEventSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsWebhooks = os
  .route({
    method: 'GET',
    path: '/events/webhooks',
    tags: ['webhooks'],
    description: 'List registered webhooks.',
    successDescription: 'List of registered webhooks.',
  })
  .output(z.array(WebhookDetailSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postEventsWebhooks = os
  .route({
    method: 'POST',
    path: '/events/webhooks',
    tags: ['webhooks'],
    description: 'Register events webhook.',
    successStatus: 201,
    successDescription: 'Successfully created webhook.',
  })
  .input(WebhookCreateSchema)
  .output(WebhookCreationSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsWebhooksWebhookID = os
  .route({
    method: 'GET',
    path: '/events/webhooks/{webhookID}',
    tags: ['webhooks'],
    description: 'Get a registered webhook.',
    successDescription: 'Successfully returned the webhook configuration.',
  })
  .input(z.object({ webhookID: z.uuid() }))
  .output(WebhookDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteEventsWebhooksWebhookID = os
  .route({
    method: 'DELETE',
    path: '/events/webhooks/{webhookID}',
    tags: ['webhooks'],
    description: 'Delete a registered webhook.',
    successDescription: 'Successfully deleted webhook.',
  })
  .input(z.object({ webhookID: z.uuid() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchEventsWebhooksWebhookID = os
  .route({
    method: 'PATCH',
    path: '/events/webhooks/{webhookID}',
    tags: ['webhooks'],
    description: 'Update a registered webhook configuration.',
    successDescription: 'Successfully updated webhook.',
  })
  .input(
    z.object({
      webhookID: z.uuid(),
      enabled: z.boolean().exactOptional(),
      name: z.string().meta({ description: 'Webhook user friendly name' }).exactOptional(),
      url: z.url().exactOptional(),
      events: z.array(z.string()).exactOptional(),
      signatureSecret: z
        .string()
        .meta({ description: 'Secret used to sign the webhook payloads' })
        .exactOptional(),
    }),
  )
  .output(WebhookDetailSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsWebhooksWebhookIDDeliveries = os
  .route({
    method: 'GET',
    path: '/events/webhooks/{webhookID}/deliveries',
    tags: ['webhooks'],
    description: 'List webhook delivery attempts.',
    successDescription: 'List of webhook delivery attempts grouped by event.',
  })
  .input(
    z.object({
      webhookID: z.uuid(),
      cursor: z.string().exactOptional(),
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(25)
        .exactOptional(),
      orderAsc: z.stringbool().default(false).exactOptional(),
      start: z.iso.datetime({ offset: true }).exactOptional(),
      end: z.iso.datetime({ offset: true }).exactOptional(),
      deliveryStatus: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['success', 'failed'])),
          ),
        )
        .exactOptional(),
      eventType: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(WebhookDeliveriesListPayloadSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getEventsWebhooksWebhookIDStats = os
  .route({
    method: 'GET',
    path: '/events/webhooks/{webhookID}/stats',
    tags: ['webhooks'],
    description: 'Get webhook delivery aggregate stats.',
    successDescription: 'Webhook delivery stats.',
  })
  .input(
    z.object({
      webhookID: z.uuid(),
      start: z.iso.datetime({ offset: true }).exactOptional(),
      end: z.iso.datetime({ offset: true }).exactOptional(),
    }),
  )
  .output(WebhookDeliveryStatsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
