import { os } from '@orpc/server'
import * as v from 'valibot'

export const deleteCartCouponDeleteJson = os
  .route({
    method: 'DELETE',
    path: '/cart.coupon.delete.json',
    tags: ['cart'],
    description: 'Delete coupon',
    successDescription: 'successful operation',
  })
  .input(v.object({ id: v.string(), store_id: v.optional(v.string()) }))
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ deleted: v.string() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
