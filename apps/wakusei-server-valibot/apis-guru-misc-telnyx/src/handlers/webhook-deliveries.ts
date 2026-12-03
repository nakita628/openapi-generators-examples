import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      'filter[status][eq]': v.optional(
        v.pipe(v.picklist(['delivered', 'failed']), v.metadata({ examples: ['delivered'] })),
      ),
      'filter[webhook][contains]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['call.initiated'] })),
      ),
      'filter[attempts][contains]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['https://fallback.example.com/webhooks'] })),
      ),
      'filter[started_at][gte]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
      ),
      'filter[started_at][lte]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
      ),
      'filter[finished_at][gte]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
      ),
      'filter[finished_at][lte]': v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['2019-03-29T11:10:00Z'] })),
      ),
      'page[number]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      'page[size]': v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 250 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(1),
              v.maxValue(250),
            ),
            '20',
          ),
          v.metadata({ default: 20 }),
        ),
      ),
    }),
  )
  .output(
    v.partial(v.object({ data: v.array(WebhookDeliverySchema), meta: PaginationMetaSimpleSchema })),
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
  .input(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        v.metadata({ examples: ['C9C0797E-901D-4349-A33C-C2C8F31A92C2'] }),
      ),
    }),
  )
  .output(v.partial(v.object({ data: WebhookDeliverySchema })))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
