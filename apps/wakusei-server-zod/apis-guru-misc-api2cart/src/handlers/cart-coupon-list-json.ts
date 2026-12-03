import { os } from '@orpc/server'
import * as z from 'zod'
import { ModelResponseCartCouponListSchema } from '../components'

export const getCartCouponListJson = os
  .route({
    method: 'GET',
    path: '/cart.coupon.list.json',
    tags: ['cart'],
    description: 'Get cart coupon discounts.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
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
      coupons_ids: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      date_start_from: z.string().exactOptional(),
      date_start_to: z.string().exactOptional(),
      date_end_from: z.string().exactOptional(),
      date_end_to: z.string().exactOptional(),
      avail: z.stringbool().exactOptional(),
      lang_id: z.string().exactOptional(),
      params: z.string().default('id,code,name,description').exactOptional(),
      response_fields: z.string().exactOptional(),
      exclude: z.string().exactOptional(),
    }),
  )
  .output(ModelResponseCartCouponListSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
