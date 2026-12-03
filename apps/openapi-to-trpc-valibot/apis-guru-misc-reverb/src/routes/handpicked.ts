import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const handpickedRouter = t.router({
  getHandpickedSlug: t.procedure
    .input(
      v.object({
        slug: v.string(),
        query: v.optional(v.string()),
        auction_price_max: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        category: v.optional(v.string()),
        product_type: v.optional(v.string()),
        conditions: v.optional(v.array(v.string())),
        decade: v.optional(v.string()),
        finish: v.optional(v.string()),
        handmade: v.optional(v.boolean()),
        item_city: v.optional(v.string()),
        item_country: v.optional(v.string()),
        item_region: v.optional(v.string()),
        item_state: v.optional(v.string()),
        make: v.optional(v.array(v.string())),
        model: v.optional(v.string()),
        must_not: v.optional(v.string()),
        price_max: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        price_min: v.optional(
          v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
        ),
        currency: v.optional(v.string()),
        year_max: v.optional(v.pipe(v.number(), v.integer())),
        year_min: v.optional(v.pipe(v.number(), v.integer())),
        accepts_gift_cards: v.optional(v.boolean()),
        preferred_seller: v.optional(v.boolean()),
        shop: v.optional(v.string()),
        shop_id: v.optional(v.string()),
        listing_type: v.optional(v.string()),
        ships_to: v.optional(v.string()),
        exclude_auctions: v.optional(v.boolean()),
        accepts_payment_plans: v.optional(v.boolean()),
        watchers_count_min: v.optional(v.pipe(v.number(), v.integer())),
        not_ids: v.optional(v.array(v.string())),
        local_pickup: v.optional(v.boolean()),
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer()), 24),
        offset: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
