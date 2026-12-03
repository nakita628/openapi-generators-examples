import { os } from '@orpc/server'
import * as z from 'zod'
import { CartCouponAddSchema } from '../components'

export const postCartCouponAddJson = os
  .route({
    method: 'POST',
    path: '/cart.coupon.add.json',
    tags: ['cart'],
    description: 'Create new coupon',
    successDescription: 'successful operation',
  })
  .input(CartCouponAddSchema)
  .output(
    z.object({
      result: z.object({ coupon_id: z.string().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
