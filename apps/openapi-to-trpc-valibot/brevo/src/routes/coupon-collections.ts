import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { GetCouponCollectionSchema } from '../components'

const t = initTRPC.create()

export const couponCollectionsRouter = t.router({
  getCouponCollections: t.procedure
    .input(
      v.object({
        limit: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
            v.maxValue(100n),
          ),
          50n,
        ),
        offset: v.optional(
          v.pipe(
            v.union([
              v.bigint(),
              v.pipe(v.number(), v.integer()),
              v.pipe(v.string(), v.regex(/^-?\d+$/)),
            ]),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          0n,
        ),
        sort: v.optional(v.picklist(['asc', 'desc']), 'desc'),
        sortBy: v.optional(
          v.picklist(['createdAt', 'remainingCoupons', 'expirationDate']),
          'createdAt',
        ),
      }),
    )
    .output(GetCouponCollectionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCouponCollections: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCouponCollectionsId: t.procedure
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchCouponCollectionsId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
