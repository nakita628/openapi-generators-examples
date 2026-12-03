import { os } from '@orpc/server'
import * as z from 'zod'
import { CartShippingZoneSchema } from '../components'

export const getCartShippingZonesListJson = os
  .route({
    method: 'GET',
    path: '/cart.shipping_zones.list.json',
    tags: ['cart'],
    description: 'Get list of shipping zones',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      store_id: z.string().exactOptional(),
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
      params: z.string().default('id,name,enabled').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: CartShippingZoneSchema.exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
