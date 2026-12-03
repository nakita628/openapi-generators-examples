import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const handpickedRouter = t.router({
  getHandpickedSlug: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String,
          query: Schema.optionalKey(Schema.String),
          auction_price_max: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          category: Schema.optionalKey(Schema.String),
          product_type: Schema.optionalKey(Schema.String),
          conditions: Schema.optionalKey(Schema.Array(Schema.String)),
          decade: Schema.optionalKey(Schema.String),
          finish: Schema.optionalKey(Schema.String),
          handmade: Schema.optionalKey(Schema.Boolean),
          item_city: Schema.optionalKey(Schema.String),
          item_country: Schema.optionalKey(Schema.String),
          item_region: Schema.optionalKey(Schema.String),
          item_state: Schema.optionalKey(Schema.String),
          make: Schema.optionalKey(Schema.Array(Schema.String)),
          model: Schema.optionalKey(Schema.String),
          must_not: Schema.optionalKey(Schema.String),
          price_max: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          price_min: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          ),
          currency: Schema.optionalKey(Schema.String),
          year_max: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          year_min: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          accepts_gift_cards: Schema.optionalKey(Schema.Boolean),
          preferred_seller: Schema.optionalKey(Schema.Boolean),
          shop: Schema.optionalKey(Schema.String),
          shop_id: Schema.optionalKey(Schema.String),
          listing_type: Schema.optionalKey(Schema.String),
          ships_to: Schema.optionalKey(Schema.String),
          exclude_auctions: Schema.optionalKey(Schema.Boolean),
          accepts_payment_plans: Schema.optionalKey(Schema.Boolean),
          watchers_count_min: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          not_ids: Schema.optionalKey(Schema.Array(Schema.String)),
          local_pickup: Schema.optionalKey(Schema.Boolean),
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(24)),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
