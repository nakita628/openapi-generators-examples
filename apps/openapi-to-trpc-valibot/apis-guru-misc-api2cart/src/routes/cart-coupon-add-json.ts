import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CartCouponAddSchema } from '../components'

const t = initTRPC.create()

export const cartCouponAddJsonRouter = t.router({
  postCartCouponAddJson: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
