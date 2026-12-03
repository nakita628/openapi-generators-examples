import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.partial(
      v.object({
        result: v.partial(v.object({ coupon_id: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
