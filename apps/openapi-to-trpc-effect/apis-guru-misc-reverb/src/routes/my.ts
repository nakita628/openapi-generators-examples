import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'

const t = initTRPC.create()

export const myRouter = t.router({
  getMyAccount: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMyAccount: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          currency: Schema.optionalKey(
            Schema.String.annotate({ description: 'The currency preference for the account' }),
          ),
          first_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The first name of the account holder' }),
          ),
          last_name: Schema.optionalKey(
            Schema.String.annotate({ description: 'The last name of the account holder' }),
          ),
          locale_code: Schema.optionalKey(
            Schema.String.annotate({ description: 'The locale code for the account' }),
          ),
          shipping_region_code: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The shipping region preference for the account',
            }),
          ),
          third_party_ad_data_consent: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'The privacy setting preference for the account',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyAddresses: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyAddresses: t.procedure.mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMyAddressesAddressId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ address_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMyAddressesAddressId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ address_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyConversations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          search: Schema.optionalKey(Schema.String),
          unread_only: Schema.optionalKey(Schema.Boolean),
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
  postMyConversations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          body: Schema.String.annotate({ description: 'The body of the message' }),
          cloudinary_photos: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description: 'An array of cloudinary data hashes (Reverb internal use only).',
            }),
          ),
          listing_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the listing being discussed',
            }),
          ),
          recipient_id: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'The id of the user you are trying to contact',
            }),
          ),
          recipient_uuid: Schema.optionalKey(
            Schema.String.annotate({
              description: 'The uuid of the user you are trying to contact',
            }),
          ),
          shop_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'The id of the shop you are trying to contact' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyConversationsConversationIdMessages: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ conversation_id: Schema.String, body: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyConversationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMyConversationsId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          read: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Should the conversation be marked as read' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyCounts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyCuratedSetProductProductId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ product_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMyCuratedSetProductProductId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ product_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyFeed: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyFeedCustomize: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyFeedGrid: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyFeedbackReceived: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyFeedbackSent: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyFollows: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyFollowsArticles: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyFollowsArticles: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ category_uuids: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyFollowsBrandsSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyFollowsBrandsSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMyFollowsBrandsSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyFollowsCategoriesCategorySubcategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ category: Schema.String, subcategory: Schema.String }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyFollowsCategoriesCategorySubcategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ category: Schema.String, subcategory: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMyFollowsCategoriesCategorySubcategory: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({ category: Schema.String, subcategory: Schema.String }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyFollowsCategoriesIdentifier: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyFollowsCategoriesIdentifier: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMyFollowsCategoriesIdentifier: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ identifier: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyFollowsCategoriesUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyFollowsCollectionsSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyFollowsCollectionsSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMyFollowsCollectionsSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyFollowsHandpickedSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyFollowsHandpickedSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMyFollowsHandpickedSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyFollowsSearch: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyFollowsSearch: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          accepts_gift_cards: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, include only items that accept gift cards',
            }),
          ),
          accepts_payment_plans: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, only show items that can be purchased with a payment plan',
            }),
          ),
          auction_price_max: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Maximum current auction price' }),
          ),
          category: Schema.optionalKey(
            Schema.String.annotate({ description: 'Category slug from /api/categories' }),
          ),
          conditions: Schema.optionalKey(
            Schema.Union([
              Schema.Literal('all'),
              Schema.Literal('new'),
              Schema.Literal('b-stock'),
              Schema.Literal('used'),
              Schema.Literal('non-functioning'),
              Schema.Literal('all-but-new'),
              Schema.Literal('poor'),
              Schema.Literal('fair'),
              Schema.Literal('good'),
              Schema.Literal('very-good'),
              Schema.Literal('excellent'),
              Schema.Literal('mint'),
            ]).annotate({
              description:
                'Condition: all,new,b-stock,used,non-functioning,all-but-new,poor,fair,good,very-good,excellent,mint',
            }),
          ),
          currency: Schema.optionalKey(
            Schema.Literals([
              'USD',
              'CAD',
              'EUR',
              'GBP',
              'AUD',
              'JPY',
              'NZD',
              'MXN',
              'DKK',
              'SEK',
              'CHF',
              'ARS',
              'BRL',
              'HKD',
              'NOK',
              'PHP',
              'PLN',
              'RUB',
            ]).annotate({ description: 'The currency to be used for the price filters' }),
          ),
          decade: Schema.optionalKey(
            Schema.String.annotate({ description: 'Decade: e.g. 1970s, early 70s' }),
          ),
          exclude_auctions: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'If true, exclude auctions' }),
          ),
          finish: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Visual finish of the item, common for guitars',
            }),
          ),
          handmade: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Handmade items only' }),
          ),
          item_city: Schema.optionalKey(
            Schema.String.annotate({ description: 'City where item is located' }),
          ),
          item_country: Schema.optionalKey(
            Schema.String.annotate({
              description: 'DEPRECATED - Country code where item is located',
            }),
          ),
          item_region: Schema.optionalKey(
            Schema.String.annotate({ description: 'Country code where item is located' }),
          ),
          item_state: Schema.optionalKey(
            Schema.String.annotate({ description: 'State or region code where item is located' }),
          ),
          listing_type: Schema.optionalKey(
            Schema.Literals(['auctions', 'offers']).annotate({
              description: 'Type of listing: auctions,offers',
            }),
          ),
          local_pickup: Schema.optionalKey(
            Schema.Boolean.annotate({ description: 'Only items that offer local pickup' }),
          ),
          make: Schema.optionalKey(
            Schema.Array(Schema.String).annotate({
              description:
                'Make(s)/brand of item (e.g. Fender). Can take a single value or an array.',
            }),
          ),
          model: Schema.optionalKey(
            Schema.String.annotate({ description: 'Model of item (e.g. Stratocaster)' }),
          ),
          must_not: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Search term negation. If you want to exclude a term, add it here',
            }),
          ),
          not_ids: Schema.optionalKey(
            Schema.Array(Schema.Number.check(Schema.isInt())).annotate({
              description: 'Listing ID negation. If you want to exclude a listing, add it here.',
            }),
          ),
          preferred_seller: Schema.optionalKey(
            Schema.Boolean.annotate({
              description: 'If true, include only items by Reverb Preferred Sellers',
            }),
          ),
          price_max: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Maximum price of search results (USD)' }),
          ),
          price_min: Schema.optionalKey(
            Schema.Number.check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ).annotate({ description: 'Minimum price of search results (USD)' }),
          ),
          product_type: Schema.optionalKey(
            Schema.String.annotate({ description: 'Product type slug from /api/categories' }),
          ),
          query: Schema.optionalKey(Schema.String.annotate({ description: 'Search query.' })),
          ships_to: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Limit search to items that ship to this country code',
            }),
          ),
          shop: Schema.optionalKey(
            Schema.String.annotate({ description: 'Slug of shop to search' }),
          ),
          shop_id: Schema.optionalKey(
            Schema.String.annotate({ description: 'ID of shop to search' }),
          ),
          watchers_count_min: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Minimum number of watchers (used to find popular items)',
            }),
          ),
          year_max: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Maximum year of manufacture',
            }),
          ),
          year_min: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description: 'Minumum year of manufacture',
            }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyFollowsShopsSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyFollowsShopsSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMyFollowsShopsSlug: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ slug: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMyFollowsFollowId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ follow_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyFollowsFollowIdAlert: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ follow_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMyFollowsFollowIdAlert: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ follow_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyListings: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
          state: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('live'))),
          sku: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyListingsDrafts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyListingsNegotiations: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  putMyListingsSlugStateEnd: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          slug: Schema.String,
          reason: Schema.Literals(['not_sold', 'reverb_sale']).annotate({
            description:
              'The reason this listing is being ended. Valid reasons: ["not_sold", "reverb_sale"].',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyLists: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyNegotiationsBuying: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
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
  getMyNegotiationsId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyNegotiationsIdAccept: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          message: Schema.optionalKey(
            Schema.String.annotate({ description: 'Message to include with accepted offer' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyNegotiationsIdCounter: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          country_code: Schema.optionalKey(Schema.String),
          layaway_terms_slug: Schema.optionalKey(Schema.String),
          message: Schema.optionalKey(
            Schema.String.annotate({ description: 'Message to include with counter offer' }),
          ),
          offer_items: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                listing_id: Schema.String,
                price: Schema.String,
                shipping_price: Schema.String,
              }),
            ),
          ),
          price: Schema.optionalKey(
            Schema.Struct({
              amount: Schema.String.annotate({
                description:
                  'The amount of money being expressed, as a POSIX-compliant decimal number',
              }),
              currency: Schema.Literals([
                'USD',
                'CAD',
                'EUR',
                'GBP',
                'AUD',
                'JPY',
                'NZD',
                'MXN',
              ]).annotate({ description: 'The currency the money will be expressed in' }),
            }),
          ),
          quantity: Schema.optionalKey(Schema.String),
          recipient_id: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'ID of the recipient of the offer. Required if you are the seller pushing an offer to a buyer.',
            }),
          ),
          region_code: Schema.optionalKey(Schema.String),
          shipping_price: Schema.optionalKey(
            Schema.Struct({
              amount: Schema.String.annotate({
                description:
                  'The amount of money being expressed, as a POSIX-compliant decimal number',
              }),
              currency: Schema.Literals([
                'USD',
                'CAD',
                'EUR',
                'GBP',
                'AUD',
                'JPY',
                'NZD',
                'MXN',
              ]).annotate({ description: 'The currency the money will be expressed in' }),
            }).annotate({ description: 'Shipping price (sellers only)' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyNegotiationsIdDecline: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyOrdersAwaitingFeedback: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersBuyingAll: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersBuyingByUuidUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyOrdersBuyingUnpaid: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersBuyingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyOrdersBuyingIdMarkReceived: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyOrdersSellingAll: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersSellingAwaitingShipment: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersSellingBuyerHistoryBuyerId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ buyer_id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyOrdersSellingByUuidUuid: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ uuid: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyOrdersSellingUnpaid: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersSellingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyOrdersSellingIdMarkPickedUp: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          date: Schema.optionalKey(
            Schema.String.annotate({ description: 'Date the item was picked up.' }),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyOrdersSellingIdShip: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.String,
          provider: Schema.String.annotate({
            description:
              'Shipping provider: One of UPS, USPS, FedEx, DHL Deutschland, DHLExpress, DHLGlobalMail, DHL, Canada Post, CanPar, Royal Mail, PostNL, Australia Post, EMS, La Poste - Colissimo, China Post, GLS, Parcelforce, Purolator, Interlogistica, Correos España, Ukraine Post, DPD Germany, DPD UK, DPD France, Hermes, TNT, Other',
          }),
          send_notification: Schema.Boolean.annotate({
            description: 'Should we send an email notification to the buyer',
          }),
          tracking_number: Schema.String.annotate({
            description: 'Tracking number provided by the shipping provider',
          }),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyOrdersSellingOrderIdRefundRequests: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ order_id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyPaymentsSelling: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(1)),
          ),
          per_page: Schema.Number.check(Schema.isInt()).pipe(
            Schema.withDecodingDefault(Effect.succeed(24)),
          ),
          offset: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
          created_start_date: Schema.optionalKey(Schema.String),
          created_end_date: Schema.optionalKey(Schema.String),
          updated_start_date: Schema.optionalKey(Schema.String),
          updated_end_date: Schema.optionalKey(Schema.String),
          order_id: Schema.optionalKey(Schema.String),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyPaymentsSellingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyPayouts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyPayoutsIdLineItems: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyRefundRequestsSelling: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMyRefundRequestsSellingId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyViewedListings: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyWishlist: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMyWishlistId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMyWishlistId: t.procedure
    .input(Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
