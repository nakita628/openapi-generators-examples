import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'filter[status][eq]?': type("'delivered' | 'failed'"),
      'filter[webhook][contains]?': type('string'),
      'filter[attempts][contains]?': type('string'),
      'filter[started_at][gte]?': type('string'),
      'filter[started_at][lte]?': type('string'),
      'filter[finished_at][gte]?': type('string'),
      'filter[finished_at][lte]?': type('string'),
      'page[number]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'page[size]?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1 & number.integer <= 250'),
    }),
  )
  .output(
    type({ 'data?': type(WebhookDeliverySchema).array(), 'meta?': PaginationMetaSimpleSchema }),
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
  .input(type({ id: type('string.uuid') }))
  .output(type({ 'data?': WebhookDeliverySchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
