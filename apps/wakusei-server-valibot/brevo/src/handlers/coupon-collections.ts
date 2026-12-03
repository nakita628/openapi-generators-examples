import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(100n),
          ),
          '50',
        ),
      ),
      offset: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          '0',
        ),
      ),
      sort: v.optional(v.optional(v.picklist(['asc', 'desc']), 'desc')),
      sortBy: v.optional(
        v.optional(v.picklist(['createdAt', 'remainingCoupons', 'expirationDate']), 'createdAt'),
      ),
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
    v.object({
      defaultCoupon: v.pipe(
        v.string(),
        v.description('Default coupons collection name'),
        v.metadata({ examples: ['Winter'] }),
      ),
      expirationDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
          ),
          v.metadata({ examples: ['2022-01-02T00:00:00Z'] }),
        ),
      ),
      name: v.pipe(
        v.string(),
        v.description('Name of the coupons collection'),
        v.metadata({ examples: ['10%OFF'] }),
      ),
      remainingCouponsAlert: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
          ),
          v.metadata({ examples: [5] }),
        ),
      ),
      remainingDaysAlert: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
          ),
          v.metadata({ examples: [5] }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        v.description('The id of the created collection'),
        v.metadata({ examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'] }),
      ),
    }),
  )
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
  .input(
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
    }),
  )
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
    v.object({
      id: v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
        ),
      ),
      defaultCoupon: v.optional(
        v.pipe(
          v.string(),
          v.description('A default coupon to be used in case there are no coupons left'),
          v.metadata({ examples: ['10 OFF'] }),
        ),
      ),
      expirationDate: v.optional(
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description(
            'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
          ),
          v.metadata({ examples: ['2024-01-01T00:00:00Z'] }),
        ),
      ),
      remainingCouponsAlert: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
          ),
          v.metadata({ examples: [5] }),
        ),
      ),
      remainingDaysAlert: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
          ),
          v.metadata({ examples: [5] }),
        ),
      ),
    }),
  )
  .output(
    v.object({
      defaultCoupon: v.pipe(
        v.string(),
        v.description('The default coupon of the collection'),
        v.metadata({ examples: ['10 OFF'] }),
      ),
      id: v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        ),
        v.description('The id of the collection'),
        v.metadata({ examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'] }),
      ),
      name: v.pipe(
        v.string(),
        v.description('The name of the collection'),
        v.metadata({ examples: ['SummerPromotions'] }),
      ),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
