import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  AppliedCouponInputSchema,
  AppliedCouponSchema,
  AppliedCouponsPaginatedSchema,
} from '../components'

const t = initTRPC.create()

export const appliedCouponsRouter = t.router({
  getAppliedCoupons: t.procedure
    .input(
      z.object({
        page: z
          .int()
          .meta({ examples: [1] })
          .exactOptional(),
        per_page: z
          .int()
          .meta({ examples: [20] })
          .exactOptional(),
        status: z
          .enum(['active', 'terminated'])
          .meta({ examples: ['active'] })
          .exactOptional(),
        external_customer_id: z
          .string()
          .meta({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })
          .exactOptional(),
        'coupon_code[]': z
          .array(z.string())
          .meta({ examples: [['BLACK_FRIDAY_2024', 'CHRISTMAS_2024']] })
          .exactOptional(),
      }),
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
