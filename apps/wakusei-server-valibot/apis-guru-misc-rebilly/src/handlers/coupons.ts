import { os } from '@orpc/server'
import * as v from 'valibot'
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
  .output(v.array(CouponSchema))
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
  .input(v.object({ id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)) }))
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      _links: v.optional(
        v.pipe(
          v.pipe(v.array(SelfLinkSchema), v.minLength(1)),
          v.description('The links related to resource.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      createdTime: v.optional(v.pipe(ServerTimestampSchema, v.description('Coupon created time.'))),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description(
            "Your coupon description. When it is not empty this is used for invoice discount item description, otherwise the item's description uses coupon's ID like 'Coupon \"COUPON-ID\"'.\n",
          ),
        ),
      ),
      discount: DiscountSchema,
      expiredTime: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description("Coupon's expire time (end time)."),
        ),
      ),
      issuedTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description("Coupon's issued time (start time)."),
      ),
      redemptionsCount: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer(), v.minValue(0)),
          v.description("Coupon's redemptions count."),
          v.metadata({ readOnly: true }),
        ),
      ),
      restrictions: v.optional(
        v.pipe(v.array(CouponRestrictionSchema), v.description('Coupon restrictions.')),
      ),
      status: v.optional(
        v.pipe(
          v.picklist(['draft', 'issued', 'expired']),
          v.description('If coupon enabled.'),
          v.metadata({ readOnly: true }),
        ),
      ),
      updatedTime: v.optional(v.pipe(ServerTimestampSchema, v.description('Coupon updated time.'))),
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
    v.object({
      id: v.pipe(v.string(), v.regex(/^[@~\-\.\w]+$/), v.maxCodePoints(50)),
      expiredTime: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description(
          "The coupon's expiry time, must be greater than the issued time. Null or empty string will immediately expire the coupon.",
        ),
      ),
    }),
  )
  .output(CouponSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
