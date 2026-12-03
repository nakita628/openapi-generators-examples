import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const cartCouponCountJsonRouter = t.router({
  getCartCouponCountJson: t.procedure
    .input(
      z.object({
        store_id: z.string().exactOptional(),
        date_start_from: z.string().exactOptional(),
        date_start_to: z.string().exactOptional(),
        date_end_from: z.string().exactOptional(),
        date_end_to: z.string().exactOptional(),
        avail: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ coupons_count: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
