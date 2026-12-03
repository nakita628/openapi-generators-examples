import { os } from '@orpc/server'
import * as z from 'zod'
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
  .input(z.object({ code: z.string().meta({ examples: ['startup_deal'] }) }))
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
    z.object({
      code: z.string().meta({ examples: ['startup_deal'] }),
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
  .input(z.object({ code: z.string().meta({ examples: ['startup_deal'] }) }))
  .output(CouponSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
