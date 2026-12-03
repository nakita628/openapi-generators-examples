import { os } from '@orpc/server'
import * as z from 'zod'
import {
  AppliedCouponInputSchema,
  AppliedCouponSchema,
  AppliedCouponsPaginatedSchema,
} from '../components'

export const getAppliedCoupons = os
  .route({
    method: 'GET',
    path: '/applied_coupons',
    tags: ['coupons'],
    summary: 'List all applied coupons',
    description:
      'This endpoint is used to list all applied coupons. You can filter by coupon status and by customer.',
    successDescription: 'Applied Coupons',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .meta({ examples: [1] })
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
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
        .preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        )
        .meta({ examples: [['BLACK_FRIDAY_2024', 'CHRISTMAS_2024']] })
        .exactOptional(),
    }),
  )
  .output(AppliedCouponsPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postAppliedCoupons = os
  .route({
    method: 'POST',
    path: '/applied_coupons',
    tags: ['coupons'],
    summary: 'Apply a coupon to a customer',
    description:
      'This endpoint is used to apply a specific coupon to a customer, before or during a subscription.',
    successDescription: 'Coupon applied',
  })
  .input(AppliedCouponInputSchema)
  .output(AppliedCouponSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
