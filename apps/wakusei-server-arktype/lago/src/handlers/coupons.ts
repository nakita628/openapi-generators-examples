import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CouponBaseInputSchema,
  CouponCreateInputSchema,
  CouponSchema,
  CouponsPaginatedSchema,
} from '../components'

export const getCoupons = os
  .route({
    method: 'GET',
    path: '/coupons',
    tags: ['coupons'],
    summary: 'List all coupons',
    description: 'This endpoint is used to list all existing coupons.',
    successDescription: 'Coupons',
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
    }),
  )
  .output(CouponsPaginatedSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCoupons = os
  .route({
    method: 'POST',
    path: '/coupons',
    tags: ['coupons'],
    summary: 'Create a coupon',
    description:
      'This endpoint is used to create a coupon that can be then attached to a customer to create a discount.',
    successDescription: 'Coupon created',
  })
  .input(CouponCreateInputSchema)
  .output(CouponSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCouponsCode = os
  .route({
    method: 'GET',
    path: '/coupons/{code}',
    tags: ['coupons'],
    summary: 'Retrieve a coupon',
    description: 'This endpoint is used to retrieve a specific coupon.',
    successDescription: 'Coupon',
  })
  .input(type({ code: type('string') }))
  .output(CouponSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCouponsCode = os
  .route({
    method: 'PUT',
    path: '/coupons/{code}',
    tags: ['coupons'],
    summary: 'Update a coupon',
    description:
      'This endpoint is used to update a coupon that can be then attached to a customer to create a discount.\n\nOnce the coupon has been applied to at least one customer, only `name`, `description`, `expiration` and `expiration_at` are updated. The other fields in the payload are ignored.',
    successDescription: 'Coupon updated',
  })
  .input(type({ code: type('string'), coupon: CouponBaseInputSchema }))
  .output(CouponSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteCouponsCode = os
  .route({
    method: 'DELETE',
    path: '/coupons/{code}',
    tags: ['coupons'],
    summary: 'Delete a coupon',
    description: 'This endpoint is used to delete a coupon.',
    successDescription: 'Coupon deleted',
  })
  .input(type({ code: type('string') }))
  .output(CouponSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
