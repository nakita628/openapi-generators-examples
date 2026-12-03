import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0 & number.integer <= 1000'),
      'offset?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 0'),
      'filter?': type('string'),
      'q?': type('string'),
      'sort?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type(CouponRedemptionSchema).array())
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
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
    type({
      id: type('string')
        .and(/^[@~\-\.\w]+$/)
        .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
