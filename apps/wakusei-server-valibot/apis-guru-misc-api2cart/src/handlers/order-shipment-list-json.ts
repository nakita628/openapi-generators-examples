import { os } from '@orpc/server'
import * as v from 'valibot'
import { ModelResponseOrderShipmentListSchema } from '../components'

export const getOrderShipmentListJson = os
  .route({
    method: 'GET',
    path: '/order.shipment.list.json',
    tags: ['order'],
    description: 'Get list of shipments by orders.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      order_id: v.string(),
      page_cursor: v.optional(v.string()),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
      ),
      count: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      params: v.optional(v.optional(v.string(), 'id,order_id,items,tracking_numbers')),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
      created_from: v.optional(v.string()),
      created_to: v.optional(v.string()),
      modified_from: v.optional(v.string()),
      modified_to: v.optional(v.string()),
      store_id: v.optional(v.string()),
    }),
  )
  .output(ModelResponseOrderShipmentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
