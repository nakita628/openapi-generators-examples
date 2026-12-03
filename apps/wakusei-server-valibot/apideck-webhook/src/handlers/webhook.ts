import { os } from '@orpc/server'
import * as v from 'valibot'
import {
  CreateWebhookRequestSchema,
  CreateWebhookResponseSchema,
  DeleteWebhookResponseSchema,
  DeliveryUrlSchema,
  DescriptionSchema,
  ExecuteWebhookResponseSchema,
  GetWebhookEventLogsResponseSchema,
  GetWebhookResponseSchema,
  GetWebhooksResponseSchema,
  ResolveWebhookResponseSchema,
  StatusSchema,
  UpdateWebhookResponseSchema,
  WebhookEventLogsFilterSchema,
  WebhookEventTypeSchema,
} from '../components'

export const getWebhookLogs = os
  .route({
    method: 'GET',
    path: '/webhook/logs',
    tags: ['Webhooks'],
    summary: 'List event logs',
    description: 'List event logs',
    successDescription: 'EventLogs',
  })
  .input(
    v.object({
      cursor: v.optional(v.nullable(v.string())),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
      filter: v.optional(WebhookEventLogsFilterSchema),
    }),
  )
  .output(GetWebhookEventLogsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhookWIdServiceId = os
  .route({
    method: 'POST',
    path: '/webhook/w/{id}/{serviceId}',
    tags: ['Webhooks'],
    summary: 'Resolve and Execute a connection webhook',
    description: 'Resolve a webhook based on lookup_id and then execute it',
    successDescription: 'Resolve Webhook',
  })
  .input(v.object({ id: v.string(), serviceId: v.string(), e: v.optional(v.string()) }))
  .output(ResolveWebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhookWebhooks = os
  .route({
    method: 'GET',
    path: '/webhook/webhooks',
    tags: ['Webhooks'],
    summary: 'List webhook subscriptions',
    description: 'List all webhook subscriptions',
    successDescription: 'Webhooks',
  })
  .input(
    v.object({
      cursor: v.optional(v.nullable(v.string())),
      limit: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(200),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(GetWebhooksResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhookWebhooks = os
  .route({
    method: 'POST',
    path: '/webhook/webhooks',
    tags: ['Webhooks'],
    summary: 'Create webhook subscription',
    description: 'Create a webhook subscription to receive events',
    successStatus: 201,
    successDescription: 'Webhooks',
  })
  .input(CreateWebhookRequestSchema)
  .output(CreateWebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhookWebhooksId = os
  .route({
    method: 'GET',
    path: '/webhook/webhooks/{id}',
    tags: ['Webhooks'],
    summary: 'Get webhook subscription',
    description: 'Get the webhook subscription details',
    successDescription: 'Webhooks',
  })
  .input(v.object({ id: v.string() }))
  .output(GetWebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteWebhookWebhooksId = os
  .route({
    method: 'DELETE',
    path: '/webhook/webhooks/{id}',
    tags: ['Webhooks'],
    summary: 'Delete webhook subscription',
    description: 'Delete a webhook subscription',
    successDescription: 'Webhooks',
  })
  .input(v.object({ id: v.string() }))
  .output(DeleteWebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchWebhookWebhooksId = os
  .route({
    method: 'PATCH',
    path: '/webhook/webhooks/{id}',
    tags: ['Webhooks'],
    summary: 'Update webhook subscription',
    description: 'Update a webhook subscription',
    successDescription: 'Webhooks',
  })
  .input(
    v.object({
      id: v.string(),
      delivery_url: v.optional(DeliveryUrlSchema),
      description: v.optional(DescriptionSchema),
      events: v.optional(
        v.pipe(
          v.array(WebhookEventTypeSchema),
          v.description(
            'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
          ),
          v.metadata({ examples: [['vault.connection.created', 'vault.connection.updated']] }),
        ),
      ),
      status: v.optional(StatusSchema),
    }),
  )
  .output(UpdateWebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhookWebhooksIdExecuteServiceId = os
  .route({
    method: 'POST',
    path: '/webhook/webhooks/{id}/execute/{serviceId}',
    tags: ['Webhooks'],
    summary: 'Execute a webhook',
    description: 'Execute a webhook',
    successDescription: 'Execute Webhook',
  })
  .input(v.object({ id: v.string(), serviceId: v.string() }))
  .output(ExecuteWebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postWebhookWebhooksIdXServiceId = os
  .route({
    method: 'POST',
    path: '/webhook/webhooks/{id}/x/{serviceId}',
    tags: ['Webhooks'],
    summary: 'Execute a webhook',
    description: 'Execute a webhook',
    successDescription: 'Execute Webhook',
  })
  .input(
    v.object({
      id: v.string(),
      serviceId: v.string(),
      l_id: v.optional(v.string()),
      e: v.optional(v.string()),
    }),
  )
  .output(ExecuteWebhookResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
