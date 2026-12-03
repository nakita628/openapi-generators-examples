import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const myRouter = t.router({
  getMyAccount: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMyAccount: t.procedure
    .input(
      v.partial(
        v.object({
          currency: v.pipe(v.string(), v.description('The currency preference for the account')),
          first_name: v.pipe(v.string(), v.description('The first name of the account holder')),
          last_name: v.pipe(v.string(), v.description('The last name of the account holder')),
          locale_code: v.pipe(v.string(), v.description('The locale code for the account')),
          shipping_region_code: v.pipe(
            v.string(),
            v.description('The shipping region preference for the account'),
          ),
          third_party_ad_data_consent: v.pipe(
            v.boolean(),
            v.description('The privacy setting preference for the account'),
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
  putMyAddressesAddressId: t.procedure.input(v.object({ address_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMyAddressesAddressId: t.procedure
    .input(v.object({ address_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyConversations: t.procedure
    .input(
      v.object({
        search: v.optional(v.string()),
        unread_only: v.optional(v.boolean()),
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer()), 24),
        offset: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyConversations: t.procedure
    .input(
      v.object({
        body: v.pipe(v.string(), v.description('The body of the message')),
        cloudinary_photos: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description('An array of cloudinary data hashes (Reverb internal use only).'),
          ),
        ),
        listing_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the listing being discussed'),
          ),
        ),
        recipient_id: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The id of the user you are trying to contact'),
          ),
        ),
        recipient_uuid: v.optional(
          v.pipe(v.string(), v.description('The uuid of the user you are trying to contact')),
        ),
        shop_id: v.optional(
          v.pipe(v.string(), v.description('The id of the shop you are trying to contact')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyConversationsConversationIdMessages: t.procedure
    .input(v.object({ conversation_id: v.string(), body: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyConversationsId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMyConversationsId: t.procedure
    .input(
      v.object({
        id: v.string(),
        read: v.optional(
          v.pipe(v.boolean(), v.description('Should the conversation be marked as read')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyCounts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyCuratedSetProductProductId: t.procedure
    .input(v.object({ product_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMyCuratedSetProductProductId: t.procedure
    .input(v.object({ product_id: v.string() }))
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
    .input(v.object({ category_uuids: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyFollowsBrandsSlug: t.procedure.input(v.object({ slug: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyFollowsBrandsSlug: t.procedure.input(v.object({ slug: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMyFollowsBrandsSlug: t.procedure.input(v.object({ slug: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyFollowsCategoriesCategorySubcategory: t.procedure
    .input(v.object({ category: v.string(), subcategory: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyFollowsCategoriesCategorySubcategory: t.procedure
    .input(v.object({ category: v.string(), subcategory: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMyFollowsCategoriesCategorySubcategory: t.procedure
    .input(v.object({ category: v.string(), subcategory: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyFollowsCategoriesIdentifier: t.procedure
    .input(v.object({ identifier: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyFollowsCategoriesIdentifier: t.procedure
    .input(v.object({ identifier: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMyFollowsCategoriesIdentifier: t.procedure
    .input(v.object({ identifier: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyFollowsCategoriesUuid: t.procedure.input(v.object({ uuid: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyFollowsCollectionsSlug: t.procedure.input(v.object({ slug: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyFollowsCollectionsSlug: t.procedure.input(v.object({ slug: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMyFollowsCollectionsSlug: t.procedure.input(v.object({ slug: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyFollowsHandpickedSlug: t.procedure.input(v.object({ slug: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyFollowsHandpickedSlug: t.procedure.input(v.object({ slug: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMyFollowsHandpickedSlug: t.procedure.input(v.object({ slug: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyFollowsSearch: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyFollowsSearch: t.procedure
    .input(
      v.partial(
        v.object({
          accepts_gift_cards: v.pipe(
            v.boolean(),
            v.description('If true, include only items that accept gift cards'),
          ),
          accepts_payment_plans: v.pipe(
            v.boolean(),
            v.description('If true, only show items that can be purchased with a payment plan'),
          ),
          auction_price_max: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Maximum current auction price'),
          ),
          category: v.pipe(v.string(), v.description('Category slug from /api/categories')),
          conditions: v.pipe(
            v.union([
              v.literal('all'),
              v.literal('new'),
              v.literal('b-stock'),
              v.literal('used'),
              v.literal('non-functioning'),
              v.literal('all-but-new'),
              v.literal('poor'),
              v.literal('fair'),
              v.literal('good'),
              v.literal('very-good'),
              v.literal('excellent'),
              v.literal('mint'),
            ]),
            v.description(
              'Condition: all,new,b-stock,used,non-functioning,all-but-new,poor,fair,good,very-good,excellent,mint',
            ),
          ),
          currency: v.pipe(
            v.picklist([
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
            ]),
            v.description('The currency to be used for the price filters'),
          ),
          decade: v.pipe(v.string(), v.description('Decade: e.g. 1970s, early 70s')),
          exclude_auctions: v.pipe(v.boolean(), v.description('If true, exclude auctions')),
          finish: v.pipe(
            v.string(),
            v.description('Visual finish of the item, common for guitars'),
          ),
          handmade: v.pipe(v.boolean(), v.description('Handmade items only')),
          item_city: v.pipe(v.string(), v.description('City where item is located')),
          item_country: v.pipe(
            v.string(),
            v.description('DEPRECATED - Country code where item is located'),
          ),
          item_region: v.pipe(v.string(), v.description('Country code where item is located')),
          item_state: v.pipe(
            v.string(),
            v.description('State or region code where item is located'),
          ),
          listing_type: v.pipe(
            v.picklist(['auctions', 'offers']),
            v.description('Type of listing: auctions,offers'),
          ),
          local_pickup: v.pipe(v.boolean(), v.description('Only items that offer local pickup')),
          make: v.pipe(
            v.array(v.string()),
            v.description(
              'Make(s)/brand of item (e.g. Fender). Can take a single value or an array.',
            ),
          ),
          model: v.pipe(v.string(), v.description('Model of item (e.g. Stratocaster)')),
          must_not: v.pipe(
            v.string(),
            v.description('Search term negation. If you want to exclude a term, add it here'),
          ),
          not_ids: v.pipe(
            v.array(v.pipe(v.number(), v.integer())),
            v.description('Listing ID negation. If you want to exclude a listing, add it here.'),
          ),
          preferred_seller: v.pipe(
            v.boolean(),
            v.description('If true, include only items by Reverb Preferred Sellers'),
          ),
          price_max: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Maximum price of search results (USD)'),
          ),
          price_min: v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.description('Minimum price of search results (USD)'),
          ),
          product_type: v.pipe(v.string(), v.description('Product type slug from /api/categories')),
          query: v.pipe(v.string(), v.description('Search query.')),
          ships_to: v.pipe(
            v.string(),
            v.description('Limit search to items that ship to this country code'),
          ),
          shop: v.pipe(v.string(), v.description('Slug of shop to search')),
          shop_id: v.pipe(v.string(), v.description('ID of shop to search')),
          watchers_count_min: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Minimum number of watchers (used to find popular items)'),
          ),
          year_max: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Maximum year of manufacture'),
          ),
          year_min: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Minumum year of manufacture'),
          ),
        }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyFollowsShopsSlug: t.procedure.input(v.object({ slug: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyFollowsShopsSlug: t.procedure.input(v.object({ slug: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMyFollowsShopsSlug: t.procedure.input(v.object({ slug: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMyFollowsFollowId: t.procedure.input(v.object({ follow_id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyFollowsFollowIdAlert: t.procedure
    .input(v.object({ follow_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMyFollowsFollowIdAlert: t.procedure
    .input(v.object({ follow_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyListings: t.procedure
    .input(
      v.object({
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
        state: v.optional(v.string(), 'live'),
        sku: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyListingsDrafts: t.procedure
    .input(
      v.partial(
        v.object({
          query: v.string(),
          auction_price_max: v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          category: v.string(),
          product_type: v.string(),
          conditions: v.array(v.string()),
          decade: v.string(),
          finish: v.string(),
          handmade: v.boolean(),
          item_city: v.string(),
          item_country: v.string(),
          item_region: v.string(),
          item_state: v.string(),
          make: v.array(v.string()),
          model: v.string(),
          must_not: v.string(),
          price_max: v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          price_min: v.pipe(
            v.number(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          currency: v.string(),
          year_max: v.pipe(v.number(), v.integer()),
          year_min: v.pipe(v.number(), v.integer()),
          accepts_gift_cards: v.boolean(),
          preferred_seller: v.boolean(),
          shop: v.string(),
          shop_id: v.string(),
          listing_type: v.string(),
          ships_to: v.string(),
          exclude_auctions: v.boolean(),
          accepts_payment_plans: v.boolean(),
          watchers_count_min: v.pipe(v.number(), v.integer()),
          not_ids: v.array(v.string()),
          local_pickup: v.boolean(),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyListingsNegotiations: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer()), 24),
        offset: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMyListingsSlugStateEnd: t.procedure
    .input(
      v.object({
        slug: v.string(),
        reason: v.pipe(
          v.picklist(['not_sold', 'reverb_sale']),
          v.description(
            'The reason this listing is being ended. Valid reasons: ["not_sold", "reverb_sale"].',
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyLists: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyNegotiationsBuying: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer()), 24),
        offset: v.optional(v.pipe(v.number(), v.integer())),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyNegotiationsId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyNegotiationsIdAccept: t.procedure
    .input(
      v.object({
        id: v.string(),
        message: v.optional(
          v.pipe(v.string(), v.description('Message to include with accepted offer')),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyNegotiationsIdCounter: t.procedure
    .input(
      v.object({
        id: v.string(),
        country_code: v.optional(v.string()),
        layaway_terms_slug: v.optional(v.string()),
        message: v.optional(
          v.pipe(v.string(), v.description('Message to include with counter offer')),
        ),
        offer_items: v.optional(
          v.array(
            v.object({ listing_id: v.string(), price: v.string(), shipping_price: v.string() }),
          ),
        ),
        price: v.optional(
          v.object({
            amount: v.pipe(
              v.string(),
              v.description(
                'The amount of money being expressed, as a POSIX-compliant decimal number',
              ),
            ),
            currency: v.pipe(
              v.picklist(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN']),
              v.description('The currency the money will be expressed in'),
            ),
          }),
        ),
        quantity: v.optional(v.string()),
        recipient_id: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'ID of the recipient of the offer. Required if you are the seller pushing an offer to a buyer.',
            ),
          ),
        ),
        region_code: v.optional(v.string()),
        shipping_price: v.optional(
          v.pipe(
            v.object({
              amount: v.pipe(
                v.string(),
                v.description(
                  'The amount of money being expressed, as a POSIX-compliant decimal number',
                ),
              ),
              currency: v.pipe(
                v.picklist(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN']),
                v.description('The currency the money will be expressed in'),
              ),
            }),
            v.description('Shipping price (sellers only)'),
          ),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyNegotiationsIdDecline: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersAwaitingFeedback: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersBuyingAll: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersBuyingByUuidUuid: t.procedure.input(v.object({ uuid: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersBuyingUnpaid: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersBuyingId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyOrdersBuyingIdMarkReceived: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersSellingAll: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersSellingAwaitingShipment: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersSellingBuyerHistoryBuyerId: t.procedure
    .input(v.object({ buyer_id: v.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyOrdersSellingByUuidUuid: t.procedure.input(v.object({ uuid: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersSellingUnpaid: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersSellingId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyOrdersSellingIdMarkPickedUp: t.procedure
    .input(
      v.object({
        id: v.string(),
        date: v.optional(v.pipe(v.string(), v.description('Date the item was picked up.'))),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyOrdersSellingIdShip: t.procedure
    .input(
      v.object({
        id: v.string(),
        provider: v.pipe(
          v.string(),
          v.description(
            'Shipping provider: One of UPS, USPS, FedEx, DHL Deutschland, DHLExpress, DHLGlobalMail, DHL, Canada Post, CanPar, Royal Mail, PostNL, Australia Post, EMS, La Poste - Colissimo, China Post, GLS, Parcelforce, Purolator, Interlogistica, Correos España, Ukraine Post, DPD Germany, DPD UK, DPD France, Hermes, TNT, Other',
          ),
        ),
        send_notification: v.pipe(
          v.boolean(),
          v.description('Should we send an email notification to the buyer'),
        ),
        tracking_number: v.pipe(
          v.string(),
          v.description('Tracking number provided by the shipping provider'),
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyOrdersSellingOrderIdRefundRequests: t.procedure
    .input(v.object({ order_id: v.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyPaymentsSelling: t.procedure
    .input(
      v.object({
        page: v.optional(v.pipe(v.number(), v.integer()), 1),
        per_page: v.optional(v.pipe(v.number(), v.integer()), 24),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        created_start_date: v.optional(v.string()),
        created_end_date: v.optional(v.string()),
        updated_start_date: v.optional(v.string()),
        updated_end_date: v.optional(v.string()),
        order_id: v.optional(v.string()),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyPaymentsSellingId: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyPayouts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyPayoutsIdLineItems: t.procedure.input(v.object({ id: v.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyRefundRequestsSelling: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMyRefundRequestsSellingId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyViewedListings: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyWishlist: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMyWishlistId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMyWishlistId: t.procedure.input(v.object({ id: v.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
