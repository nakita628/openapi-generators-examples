import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [1] }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          v.metadata({ examples: [20] }),
        ),
      ),
      status: v.optional(
        v.pipe(v.picklist(['active', 'terminated']), v.metadata({ examples: ['active'] })),
      ),
      external_customer_id: v.optional(
        v.pipe(v.string(), v.metadata({ examples: ['5eb02857-a71e-4ea2-bcf9-57d3a41bc6ba'] })),
      ),
      'coupon_code[]': v.optional(
        v.pipe(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
          v.metadata({ examples: [['BLACK_FRIDAY_2024', 'CHRISTMAS_2024']] }),
        ),
      ),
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
