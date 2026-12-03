import { os } from '@orpc/server'
import * as z from 'zod'
import { BasketLiveShippingServiceSchema } from '../components'

export const getBasketLiveShippingServiceListJson = os
  .route({
    method: 'GET',
    path: '/basket.live_shipping_service.list.json',
    tags: ['basket'],
    description: 'Retrieve a list of live shipping rate services. (Beta)',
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
    }),
  )
  .output(
    z.object({
      result: z
        .object({
          live_shipping_services: z.array(BasketLiveShippingServiceSchema).exactOptional(),
        })
        .exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
