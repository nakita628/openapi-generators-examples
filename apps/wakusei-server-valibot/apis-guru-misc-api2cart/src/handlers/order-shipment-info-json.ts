import { os } from '@orpc/server'
import * as v from 'valibot'
import { ModelResponseOrderShipmentListSchema } from '../components'

export const getOrderShipmentInfoJson = os
  .route({
    method: 'GET',
    path: '/order.shipment.info.json',
    tags: ['order'],
    description: 'Get information of shipment.',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      id: v.string(),
      order_id: v.string(),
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
      params: v.optional(v.optional(v.string(), 'id,order_id,items,tracking_numbers')),
      response_fields: v.optional(v.string()),
      exclude: v.optional(v.string()),
      store_id: v.optional(v.string()),
    }),
  )
  .output(ModelResponseOrderShipmentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
