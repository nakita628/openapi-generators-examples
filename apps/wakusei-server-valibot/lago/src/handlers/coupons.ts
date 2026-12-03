import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .input(v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup_deal'] })) }))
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
  .input(
    v.object({
      code: v.pipe(v.string(), v.metadata({ examples: ['startup_deal'] })),
      coupon: CouponBaseInputSchema,
    }),
  )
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
  .input(v.object({ code: v.pipe(v.string(), v.metadata({ examples: ['startup_deal'] })) }))
  .output(CouponSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
