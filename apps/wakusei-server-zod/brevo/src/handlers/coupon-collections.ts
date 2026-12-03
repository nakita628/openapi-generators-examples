import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      limit: z.coerce.bigint().pipe(z.int64().min(0n).max(100n)).default(50n).exactOptional(),
      offset: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
      sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
      sortBy: z
        .enum(['createdAt', 'remainingCoupons', 'expirationDate'])
        .default('createdAt')
        .exactOptional(),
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
    z.object({
      defaultCoupon: z
        .string()
        .meta({ description: 'Default coupons collection name', examples: ['Winter'] }),
      expirationDate: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
          examples: ['2022-01-02T00:00:00Z'],
        })
        .exactOptional(),
      name: z
        .string()
        .meta({ description: 'Name of the coupons collection', examples: ['10%OFF'] }),
      remainingCouponsAlert: z
        .int()
        .meta({
          description:
            'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
          examples: [5],
        })
        .exactOptional(),
      remainingDaysAlert: z
        .int()
        .meta({
          description:
            'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
          examples: [5],
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      id: z
        .uuidv4()
        .meta({
          description: 'The id of the created collection',
          examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
        }),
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
  .input(z.object({ id: z.uuidv4() }))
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
    z.object({
      id: z.uuidv4(),
      defaultCoupon: z
        .string()
        .meta({
          description: 'A default coupon to be used in case there are no coupons left',
          examples: ['10 OFF'],
        })
        .exactOptional(),
      expirationDate: z.iso
        .datetime({ offset: true })
        .meta({
          description:
            'Specify an expiration date for the coupon collection in RFC3339 format. Use null to remove the expiration date.',
          examples: ['2024-01-01T00:00:00Z'],
        })
        .exactOptional(),
      remainingCouponsAlert: z
        .int()
        .meta({
          description:
            'Send a notification alert (email) when the remaining coupons count is equal or fall bellow this number. Use null to disable alerts.',
          examples: [5],
        })
        .exactOptional(),
      remainingDaysAlert: z
        .int()
        .meta({
          description:
            'Send a notification alert (email) when the remaining days until the expiration date are equal or fall bellow this number. Use null to disable alerts.',
          examples: [5],
        })
        .exactOptional(),
    }),
  )
  .output(
    z.object({
      defaultCoupon: z
        .string()
        .meta({ description: 'The default coupon of the collection', examples: ['10 OFF'] }),
      id: z
        .uuidv4()
        .meta({
          description: 'The id of the collection',
          examples: ['23befbae-1505-47a8-bd27-e30ef739f32c'],
        }),
      name: z
        .string()
        .meta({ description: 'The name of the collection', examples: ['SummerPromotions'] }),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
