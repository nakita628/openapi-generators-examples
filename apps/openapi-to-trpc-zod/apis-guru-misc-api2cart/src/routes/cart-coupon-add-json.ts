import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { CartCouponAddSchema } from '../components'

const t = initTRPC.create()

export const cartCouponAddJsonRouter = t.router({
  postCartCouponAddJson: t.procedure
    .input(CartCouponAddSchema)
    .output(
      z.object({
        result: z.object({ coupon_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
