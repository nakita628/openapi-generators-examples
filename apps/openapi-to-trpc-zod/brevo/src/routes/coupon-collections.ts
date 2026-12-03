import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { GetCouponCollectionSchema } from '../components'

const t = initTRPC.create()

export const couponCollectionsRouter = t.router({
  getCouponCollections: t.procedure
    .input(
      z.object({
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n).max(100n))
          .default(50n)
          .exactOptional(),
        offset: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64().min(0n))
          .default(0n)
          .exactOptional(),
        sort: z.enum(['asc', 'desc']).default('desc').exactOptional(),
        sortBy: z
          .enum(['createdAt', 'remainingCoupons', 'expirationDate'])
          .default('createdAt')
          .exactOptional(),
      }),
    )
    .output(GetCouponCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCouponCollections: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCouponCollectionsId: t.procedure
    .input(z.object({ id: z.uuidv4() }))
    .output(GetCouponCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCouponCollectionsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
