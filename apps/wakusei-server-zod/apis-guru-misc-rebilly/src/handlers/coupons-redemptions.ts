import { os } from '@orpc/server'
import * as z from 'zod'
import { CouponRedemptionSchema } from '../components'

export const getCouponsRedemptions = os
  .route({
    method: 'GET',
    path: '/coupons-redemptions',
    tags: ['Coupons'],
    summary: 'Retrieve a list of coupon redemptions',
    successDescription: 'Coupons redemptions were retrieved successfully.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0).max(1000),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(0),
        )
        .exactOptional(),
      filter: z.string().exactOptional(),
      q: z.string().exactOptional(),
      sort: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.array(CouponRedemptionSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCouponsRedemptions = os
  .route({
    method: 'POST',
    path: '/coupons-redemptions',
    tags: ['Coupons'],
    summary: 'Redeem a coupon',
    description: 'Redeem a coupon.\n',
    successStatus: 201,
    successDescription: 'Coupon was redeemed.',
  })
  .input(CouponRedemptionSchema)
  .output(CouponRedemptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCouponsRedemptionsId = os
  .route({
    method: 'GET',
    path: '/coupons-redemptions/{id}',
    tags: ['Coupons'],
    summary: 'Retrieve a coupon redemption with specified identifier string',
    successDescription: 'Retrieve a coupon redemption with specified identifier string.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .output(CouponRedemptionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCouponsRedemptionsIdCancel = os
  .route({
    method: 'POST',
    path: '/coupons-redemptions/{id}/cancel',
    tags: ['Coupons'],
    summary: 'Cancel a coupon redemption',
    successStatus: 201,
    successDescription: 'Cancel a coupon redemption.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
