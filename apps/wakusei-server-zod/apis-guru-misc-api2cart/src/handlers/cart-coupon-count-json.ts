import { os } from '@orpc/server'
import * as z from 'zod'

export const getCartCouponCountJson = os
  .route({
    method: 'GET',
    path: '/cart.coupon.count.json',
    tags: ['cart'],
    description: 'Get cart coupons count.',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      store_id: z.string().exactOptional(),
      date_start_from: z.string().exactOptional(),
      date_start_to: z.string().exactOptional(),
      date_end_from: z.string().exactOptional(),
      date_end_to: z.string().exactOptional(),
      avail: z.stringbool().default(true).exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ coupons_count: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
