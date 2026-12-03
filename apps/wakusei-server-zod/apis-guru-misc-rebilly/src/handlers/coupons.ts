import { os } from '@orpc/server'
import * as z from 'zod'
import {
  CouponRestrictionSchema,
  CouponSchema,
  DiscountSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
} from '../components'

export const getCoupons = os
  .route({
    method: 'GET',
    path: '/coupons',
    tags: ['Coupons'],
    summary: 'Retrieve a list of coupons',
    description: 'Retrieve a list of coupons.\n',
    successDescription: 'A list of coupons was retrieved successfully.',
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
  .output(z.array(CouponSchema))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCoupons = os
  .route({
    method: 'POST',
    path: '/coupons',
    tags: ['Coupons'],
    summary: 'Create a coupon',
    description: 'Create a coupon.\n',
    successStatus: 201,
    successDescription: 'Coupon was created.',
  })
  .input(CouponSchema)
  .output(CouponSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCouponsId = os
  .route({
    method: 'GET',
    path: '/coupons/{id}',
    tags: ['Coupons'],
    summary: 'Retrieve a coupon',
    description: 'Retrieve a coupon with specified coupon ID string.\n',
    successDescription: 'Coupon was retrieved successfully.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
    }),
  )
  .output(CouponSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putCouponsId = os
  .route({
    method: 'PUT',
    path: '/coupons/{id}',
    tags: ['Coupons'],
    summary: 'Create or update a coupon with predefined coupon ID',
    description: 'Create or update a coupon with predefined coupon ID.\n',
    successDescription: 'Coupon was updated.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      _links: z
        .array(SelfLinkSchema)
        .min(1)
        .meta({ description: 'The links related to resource.', readOnly: true })
        .exactOptional(),
      createdTime: ServerTimestampSchema.meta({
        description: 'Coupon created time.',
      }).exactOptional(),
      description: z
        .string()
        .meta({
          description:
            "Your coupon description. When it is not empty this is used for invoice discount item description, otherwise the item's description uses coupon's ID like 'Coupon \"COUPON-ID\"'.\n",
        })
        .exactOptional(),
      discount: DiscountSchema,
      expiredTime: z.iso
        .datetime({ offset: true })
        .meta({ description: "Coupon's expire time (end time)." })
        .exactOptional(),
      issuedTime: z.iso
        .datetime({ offset: true })
        .meta({ description: "Coupon's issued time (start time)." }),
      redemptionsCount: z
        .int()
        .min(0)
        .meta({ description: "Coupon's redemptions count.", readOnly: true })
        .exactOptional(),
      restrictions: z
        .array(CouponRestrictionSchema)
        .meta({ description: 'Coupon restrictions.' })
        .exactOptional(),
      status: z
        .enum(['draft', 'issued', 'expired'])
        .meta({ description: 'If coupon enabled.', readOnly: true })
        .exactOptional(),
      updatedTime: ServerTimestampSchema.meta({
        description: 'Coupon updated time.',
      }).exactOptional(),
    }),
  )
  .output(CouponSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCouponsIdExpiration = os
  .route({
    method: 'POST',
    path: '/coupons/{id}/expiration',
    tags: ['Coupons'],
    summary: "Set a coupon's expiration time",
    description:
      "Set a coupon's expiry time with the specified coupon ID.\nThe expiredTime of a coupon must be greater than its issuedTime.\nThis cannot be performed on expired coupons.\n",
    successStatus: 201,
    successDescription: 'Coupon expiration was successfully set.',
  })
  .input(
    z.object({
      id: z
        .string()
        .regex(/^[@~\-\.\w]+$/)
        .max(50),
      expiredTime: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            "The coupon's expiry time, must be greater than the issued time. Null or empty string will immediately expire the coupon.",
        }),
    }),
  )
  .output(CouponSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
