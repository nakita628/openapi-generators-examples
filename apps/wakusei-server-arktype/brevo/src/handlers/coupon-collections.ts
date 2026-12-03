import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetCouponCollectionSchema } from '../components'

export const getCouponCollections = os
  .route({
    method: 'GET',
    path: '/couponCollections',
    tags: ['Coupons'],
    summary: 'Get all your coupon collections',
    description:
      'Retrieve a paginated list of all coupon collections in your Brevo account. Results can be sorted by creation date, remaining coupons count, or expiration date, in ascending or descending order. Pagination defaults to 50 collections per page (maximum 100).',
    successDescription: 'Coupon collections',
  })
  .input(
    type({
      'limit?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0'))
        .narrow((data, ctx) => data <= 100n || ctx.mustBe('at most 100')),
      'offset?': type('string')
        .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
        .narrow(
          (data, ctx) =>
            (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
            ctx.mustBe('an int64'),
        )
        .narrow((data, ctx) => data >= 0n || ctx.mustBe('at least 0')),
      'sort?': type("'asc' | 'desc'"),
      'sortBy?': type("'createdAt' | 'remainingCoupons' | 'expirationDate'"),
    }),
  )
  .output(GetCouponCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCouponCollections = os
  .route({
    method: 'POST',
    path: '/couponCollections',
    tags: ['Coupons'],
    summary: 'Create а coupon collection',
    description:
      'Create a new coupon collection with a name and a default coupon value. You can optionally set an expiration date in RFC3339 format and configure alert thresholds to receive email notifications when remaining coupons or remaining days before expiration fall below a specified number. The collection ID is auto-generated as a UUID and returned in the response.',
    successStatus: 201,
    successDescription: 'Coupon collection created',
  })
  .input(
    type({
      defaultCoupon: type('string').describe('Default coupons collection name'),
      'expirationDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
      ),
      name: type('string').describe('Name of the coupons collection'),
      'remainingCouponsAlert?': type('number.integer').describe(
        'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
      ),
      'remainingDaysAlert?': type('number.integer').describe(
        'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
      ),
    }),
  )
  .output(type({ id: type('string.uuid.v4').describe('The id of the created collection') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCouponCollectionsId = os
  .route({
    method: 'GET',
    path: '/couponCollections/{id}',
    tags: ['Coupons'],
    summary: 'Get a coupon collection by id',
    description:
      'Retrieve the details of a single coupon collection by its UUID. The response includes the collection name, default coupon value, total and remaining coupon counts, and creation timestamp. Returns a `404` error if no collection matches the provided ID.',
    successDescription: 'Coupon collection',
  })
  .input(type({ id: type('string.uuid.v4') }))
  .output(GetCouponCollectionSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchCouponCollectionsId = os
  .route({
    method: 'PATCH',
    path: '/couponCollections/{id}',
    tags: ['Coupons'],
    summary: 'Update a coupon collection by id',
    description:
      'Update an existing coupon collection by its UUID. You can modify the default coupon value, set or remove the expiration date (pass `null` to remove), and configure or disable alert thresholds for remaining coupons or remaining days. Only the fields included in the request body are updated; omitted fields remain unchanged.',
    successDescription: 'Coupon collection updated',
  })
  .input(
    type({
      id: type('string.uuid.v4'),
      'defaultCoupon?': type('string').describe(
        'A default coupon to be used in case there are no coupons left',
      ),
      'expirationDate?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ).describe(
        'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
      ),
      'remainingCouponsAlert?': type('number.integer').describe(
        'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
      ),
      'remainingDaysAlert?': type('number.integer').describe(
        'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
      ),
    }),
  )
  .output(
    type({
      defaultCoupon: type('string').describe('The default coupon of the collection'),
      id: type('string.uuid.v4').describe('The id of the collection'),
      name: type('string').describe('The name of the collection'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
