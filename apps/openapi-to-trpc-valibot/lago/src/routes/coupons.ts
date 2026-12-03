import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  CouponBaseInputSchema,
  CouponCreateInputSchema,
  CouponSchema,
  CouponsPaginatedSchema,
} from '../components'

const t = initTRPC.create()

export const couponsRouter = t.router({
  getCoupons: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
        }),
      ),
    )
    .output(CouponsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCoupons: t.procedure
    .input(CouponCreateInputSchema)
    .output(CouponSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCouponsCode: t.procedure
    .input(v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup_deal'] })) }))
    .output(CouponSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCouponsCode: t.procedure
    .input(
      v.object({
        code: v.pipe(v.string(), v.metadata({ examples: ['startup_deal'] })),
        coupon: CouponBaseInputSchema,
      }),
    )
    .output(CouponSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCouponsCode: t.procedure
    .input(v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup_deal'] })) }))
    .output(CouponSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
