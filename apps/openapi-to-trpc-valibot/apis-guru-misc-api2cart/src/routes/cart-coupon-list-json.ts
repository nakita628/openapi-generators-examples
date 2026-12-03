import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ModelResponseCartCouponListSchema } from '../components'

const t = initTRPC.create()

export const cartCouponListJsonRouter = t.router({
  getCartCouponListJson: t.procedure
    .input(
      v.object({
        page_cursor: v.optional(v.string()),
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
        coupons_ids: v.optional(v.string()),
        store_id: v.optional(v.string()),
        date_start_from: v.optional(v.string()),
        date_start_to: v.optional(v.string()),
        date_end_from: v.optional(v.string()),
        date_end_to: v.optional(v.string()),
        avail: v.optional(v.boolean()),
        lang_id: v.optional(v.string()),
        params: v.optional(v.string(), 'id,code,name,description'),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
      }),
    )
    .output(ModelResponseCartCouponListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
