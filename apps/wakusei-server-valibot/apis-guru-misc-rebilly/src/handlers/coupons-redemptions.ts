import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
          v.maxValue(1000),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(0),
        ),
      ),
      filter: v.optional(v.string()),
      q: v.optional(v.string()),
      sort: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.string()),
        ),
      ),
    }),
  )
  .output(v.array(CouponRedemptionSchema))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
