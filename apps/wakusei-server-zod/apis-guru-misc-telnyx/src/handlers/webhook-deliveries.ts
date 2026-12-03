import { os } from '@orpc/server'
import * as z from 'zod'
import { PaginationMetaSimpleSchema, WebhookDeliverySchema } from '../components'

export const getWebhookDeliveries = os
  .route({
    method: 'GET',
    path: '/webhook_deliveries',
    tags: ['Webhooks'],
    summary: 'List webhook deliveries',
    description: 'Lists webhook_deliveries for the authenticated user',
    successDescription: 'A paginated array of webhook_delivery attempts',
  })
  .input(
    z.object({
      'filter[status][eq]': z
        .enum(['delivered', 'failed'])
        .meta({ examples: ['delivered'] })
        .exactOptional(),
      'filter[webhook][contains]': z
        .string()
        .meta({ examples: ['call.initiated'] })
        .exactOptional(),
      'filter[attempts][contains]': z
        .string()
        .meta({ examples: ['https://fallback.example.com/webhooks'] })
        .exactOptional(),
      'filter[started_at][gte]': z
        .string()
        .meta({ examples: ['2019-03-29T11:10:00Z'] })
        .exactOptional(),
      'filter[started_at][lte]': z
        .string()
        .meta({ examples: ['2019-03-29T11:10:00Z'] })
        .exactOptional(),
      'filter[finished_at][gte]': z
        .string()
        .meta({ examples: ['2019-03-29T11:10:00Z'] })
        .exactOptional(),
      'filter[finished_at][lte]': z
        .string()
        .meta({ examples: ['2019-03-29T11:10:00Z'] })
        .exactOptional(),
      'page[number]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .default(1)
        .exactOptional(),
      'page[size]': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1).max(250),
        )
        .default(20)
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      data: z.array(WebhookDeliverySchema).exactOptional(),
      meta: PaginationMetaSimpleSchema.exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getWebhookDeliveriesId = os
  .route({
    method: 'GET',
    path: '/webhook_deliveries/{id}',
    tags: ['Webhooks'],
    summary: 'Find webhook_delivery details by ID',
    description:
      'Provides webhook_delivery debug data, such as timestamps, delivery status and attempts.',
    successDescription: 'Webhook delivery record.',
  })
  .input(z.object({ id: z.uuid().meta({ examples: ['C9C0797E-901D-4349-A33C-C2C8F31A92C2'] }) }))
  .output(z.object({ data: WebhookDeliverySchema.exactOptional() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
