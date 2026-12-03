import { oc } from '@orpc/contract'
import { type } from 'arktype'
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
      type({
        'cursor?': type('string | null'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
        'filter?': WebhookEventLogsFilterSchema,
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
    .input(type({ id: type('string'), serviceId: type('string'), 'e?': type('string') }))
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
      type({
        'cursor?': type('string | null'),
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 200'),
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
    .input(type({ id: type('string') }))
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
    .input(type({ id: type('string') }))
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
      type({
        id: type('string'),
        'delivery_url?': DeliveryUrlSchema,
        'description?': DescriptionSchema,
        'events?': type(WebhookEventTypeSchema)
          .array()
          .describe(
            'The list of subscribed events for this webhook. [`*`] indicates that all events are enabled.',
          ),
        'status?': StatusSchema,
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
    .input(type({ id: type('string'), serviceId: type('string') }))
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
      type({
        id: type('string'),
        serviceId: type('string'),
        'l_id?': type('string'),
        'e?': type('string'),
      }),
    )
    .output(ExecuteWebhookResponseSchema),
}
