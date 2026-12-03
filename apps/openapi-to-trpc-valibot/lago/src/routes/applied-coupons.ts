import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  AppliedCouponInputSchema,
  AppliedCouponSchema,
  AppliedCouponsPaginatedSchema,
} from '../components'

const t = initTRPC.create()

export const appliedCouponsRouter = t.router({
  getAppliedCoupons: t.procedure
    .input(
      v.partial(
        v.object({
          page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
          per_page: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [20] })),
          status: v.pipe(
            v.picklist(['active', 'terminated']),
            v.metadata({ examples: ['active'] }),
          ),
          external_customer_id: v.pipe(
            v.string(),
            v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] }),
          ),
          'coupon_code[]': v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['BLACK_FRIDAY_2024', 'CHRISTMAS_2024']] }),
          ),
        }),
      ),
    )
    .output(AppliedCouponsPaginatedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAppliedCoupons: t.procedure
    .input(AppliedCouponInputSchema)
    .output(AppliedCouponSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
