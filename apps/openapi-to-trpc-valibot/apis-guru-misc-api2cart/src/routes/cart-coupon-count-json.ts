import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const cartCouponCountJsonRouter = t.router({
  getCartCouponCountJson: t.procedure
    .input(
      v.object({
        store_id: v.optional(v.string()),
        date_start_from: v.optional(v.string()),
        date_start_to: v.optional(v.string()),
        date_end_from: v.optional(v.string()),
        date_end_to: v.optional(v.string()),
        avail: v.optional(v.boolean(), true),
      }),
    )
    .output(
      v.partial(
        v.object({
          result: v.partial(v.object({ coupons_count: v.string() })),
          return_code: v.pipe(v.number(), v.integer()),
          return_message: v.string(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
