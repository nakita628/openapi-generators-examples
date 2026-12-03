import { oc } from '@orpc/contract'
import * as z from 'zod'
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
} from './components'

export const contract = {
  getWebhookLogs: oc
    .route({
      method: 'GET',
      path: '/webhook/logs',
      tags: ['Webhooks'],
      summary: 'List event logs',
      description: 'List event logs',
      successDescription: 'EventLogs',
    })
    .input(
      z.object({
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
        filter: WebhookEventLogsFilterSchema.exactOptional(),
      }),
    )
    .output(GetWebhookEventLogsResponseSchema),
  postWebhookWIdServiceId: oc
    .route({
      method: 'POST',
      path: '/webhook/w/{id}/{serviceId}',
      tags: ['Webhooks'],
      summary: 'Resolve and Execute a connection webhook',
      description: 'Resolve a webhook based on lookup_id and then execute it',
      successDescription: 'Resolve Webhook',
    })
    .input(z.object({ id: z.string(), serviceId: z.string(), e: z.string().exactOptional() }))
    .output(ResolveWebhookResponseSchema),
  getWebhookWebhooks: oc
    .route({
      method: 'GET',
      path: '/webhook/webhooks',
      tags: ['Webhooks'],
      summary: 'List webhook subscriptions',
      description: 'List all webhook subscriptions',
      successDescription: 'Webhooks',
    })
    .input(
      z.object({
        cursor: z.string().nullable().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int().min(1).max(200),
          )
          .default(20)
          .exactOptional(),
      }),
    )
    .output(GetWebhooksResponseSchema),
  postWebhookWebhooks: oc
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
    .output(CreateWebhookResponseSchema),
  getWebhookWebhooksId: oc
    .route({
      method: 'GET',
      path: '/webhook/webhooks/{id}',
      tags: ['Webhooks'],
      summary: 'Get webhook subscription',
      description: 'Get the webhook subscription details',
      successDescription: 'Webhooks',
    })
    .input(z.object({ id: z.string() }))
    .output(GetWebhookResponseSchema),
  deleteWebhookWebhooksId: oc
    .route({
      method: 'DELETE',
      path: '/webhook/webhooks/{id}',
      tags: ['Webhooks'],
      summary: 'Delete webhook subscription',
      description: 'Delete a webhook subscription',
      successDescription: 'Webhooks',
    })
    .input(z.object({ id: z.string() }))
    .output(DeleteWebhookResponseSchema),
  patchWebhookWebhooksId: oc
    .route({
      method: 'PATCH',
      path: '/webhook/webhooks/{id}',
      tags: ['Webhooks'],
      summary: 'Update webhook subscription',
      description: 'Update a webhook subscription',
      successDescription: 'Webhooks',
    })
    .input(
      z.object({
        id: z.string(),
        delivery_url: DeliveryUrlSchema.exactOptional(),
        description: DescriptionSchema.exactOptional(),
        events: z
          .array(WebhookEventTypeSchema)
          .meta({
            description:
              'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
            examples: [['vault.connection.created', 'vault.connection.updated']],
          })
          .exactOptional(),
        status: StatusSchema.exactOptional(),
      }),
    )
    .output(UpdateWebhookResponseSchema),
  postWebhookWebhooksIdExecuteServiceId: oc
    .route({
      method: 'POST',
      path: '/webhook/webhooks/{id}/execute/{serviceId}',
      tags: ['Webhooks'],
      summary: 'Execute a webhook',
      description: 'Execute a webhook',
      successDescription: 'Execute Webhook',
    })
    .input(z.object({ id: z.string(), serviceId: z.string() }))
    .output(ExecuteWebhookResponseSchema),
  postWebhookWebhooksIdXServiceId: oc
    .route({
      method: 'POST',
      path: '/webhook/webhooks/{id}/x/{serviceId}',
      tags: ['Webhooks'],
      summary: 'Execute a webhook',
      description: 'Execute a webhook',
      successDescription: 'Execute Webhook',
    })
    .input(
      z.object({
        id: z.string(),
        serviceId: z.string(),
        l_id: z.string().exactOptional(),
        e: z.string().exactOptional(),
      }),
    )
    .output(ExecuteWebhookResponseSchema),
}
