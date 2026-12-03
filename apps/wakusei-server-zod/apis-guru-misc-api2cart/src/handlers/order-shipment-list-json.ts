import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      order_id: z.string(),
      page_cursor: z.string().exactOptional(),
      start: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(0)
        .exactOptional(),
      count: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(10)
        .exactOptional(),
      params: z.string().default('id,order_id,items,tracking_numbers').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
      created_from: z.string().exactOptional(),
      created_to: z.string().exactOptional(),
      modified_from: z.string().exactOptional(),
      modified_to: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
    }),
  )
  .output(ModelResponseOrderShipmentListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
