import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'status?': type("'active' | 'terminated'"),
      'external_customer_id?': type('string'),
      'coupon_code[]?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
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
