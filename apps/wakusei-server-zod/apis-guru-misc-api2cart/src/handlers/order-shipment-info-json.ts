import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z.string(),
      order_id: z.string(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      params: z.string().default('id,order_id,items,tracking_numbers').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
    }),
  )
  .output(ModelResponseOrderShipmentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
