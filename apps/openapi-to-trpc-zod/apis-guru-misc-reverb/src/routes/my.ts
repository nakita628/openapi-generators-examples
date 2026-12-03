import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const myRouter = t.router({
  getMyAccount: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMyAccount: t.procedure
    .input(
      z.object({
        currency: z
          .string()
          .meta({ description: 'The currency preference for the account' })
          .exactOptional(),
        first_name: z
          .string()
          .meta({ description: 'The first name of the account holder' })
          .exactOptional(),
        last_name: z
          .string()
          .meta({ description: 'The last name of the account holder' })
          .exactOptional(),
        locale_code: z
          .string()
          .meta({ description: 'The locale code for the account' })
          .exactOptional(),
        shipping_region_code: z
          .string()
          .meta({ description: 'The shipping region preference for the account' })
          .exactOptional(),
        third_party_ad_data_consent: z
          .boolean()
          .meta({ description: 'The privacy setting preference for the account' })
          .exactOptional(),
      }),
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
  putMyAddressesAddressId: t.procedure.input(z.object({ address_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMyAddressesAddressId: t.procedure
    .input(z.object({ address_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyConversations: t.procedure
    .input(
      z.object({
        search: z.string().exactOptional(),
        unread_only: z.boolean().exactOptional(),
        page: z.int().default(1).exactOptional(),
        per_page: z.int().default(24).exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyConversations: t.procedure
    .input(
      z.object({
        body: z.string().meta({ description: 'The body of the message' }),
        cloudinary_photos: z
          .array(z.string())
          .meta({ description: 'An array of cloudinary data hashes (Reverb internal use only).' })
          .exactOptional(),
        listing_id: z
          .int()
          .meta({ description: 'The id of the listing being discussed' })
          .exactOptional(),
        recipient_id: z
          .int()
          .meta({ description: 'The id of the user you are trying to contact' })
          .exactOptional(),
        recipient_uuid: z
          .string()
          .meta({ description: 'The uuid of the user you are trying to contact' })
          .exactOptional(),
        shop_id: z
          .string()
          .meta({ description: 'The id of the shop you are trying to contact' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyConversationsConversationIdMessages: t.procedure
    .input(z.object({ conversation_id: z.string(), body: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyConversationsId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMyConversationsId: t.procedure
    .input(
      z.object({
        id: z.string(),
        read: z
          .boolean()
          .meta({ description: 'Should the conversation be marked as read' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyCounts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyCuratedSetProductProductId: t.procedure
    .input(z.object({ product_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMyCuratedSetProductProductId: t.procedure
    .input(z.object({ product_id: z.string() }))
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
    .input(z.object({ category_uuids: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyFollowsBrandsSlug: t.procedure.input(z.object({ slug: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyFollowsBrandsSlug: t.procedure.input(z.object({ slug: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMyFollowsBrandsSlug: t.procedure.input(z.object({ slug: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyFollowsCategoriesCategorySubcategory: t.procedure
    .input(z.object({ category: z.string(), subcategory: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyFollowsCategoriesCategorySubcategory: t.procedure
    .input(z.object({ category: z.string(), subcategory: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMyFollowsCategoriesCategorySubcategory: t.procedure
    .input(z.object({ category: z.string(), subcategory: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyFollowsCategoriesIdentifier: t.procedure
    .input(z.object({ identifier: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyFollowsCategoriesIdentifier: t.procedure
    .input(z.object({ identifier: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMyFollowsCategoriesIdentifier: t.procedure
    .input(z.object({ identifier: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyFollowsCategoriesUuid: t.procedure.input(z.object({ uuid: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyFollowsCollectionsSlug: t.procedure.input(z.object({ slug: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyFollowsCollectionsSlug: t.procedure.input(z.object({ slug: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMyFollowsCollectionsSlug: t.procedure.input(z.object({ slug: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyFollowsHandpickedSlug: t.procedure.input(z.object({ slug: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyFollowsHandpickedSlug: t.procedure.input(z.object({ slug: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMyFollowsHandpickedSlug: t.procedure.input(z.object({ slug: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyFollowsSearch: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyFollowsSearch: t.procedure
    .input(
      z.object({
        accepts_gift_cards: z
          .boolean()
          .meta({ description: 'If true, include only items that accept gift cards' })
          .exactOptional(),
        accepts_payment_plans: z
          .boolean()
          .meta({
            description: 'If true, only show items that can be purchased with a payment plan',
          })
          .exactOptional(),
        auction_price_max: z
          .float32()
          .meta({ description: 'Maximum current auction price' })
          .exactOptional(),
        category: z
          .string()
          .meta({ description: 'Category slug from /api/categories' })
          .exactOptional(),
        conditions: z
          .union([
            z.literal('all'),
            z.literal('new'),
            z.literal('b-stock'),
            z.literal('used'),
            z.literal('non-functioning'),
            z.literal('all-but-new'),
            z.literal('poor'),
            z.literal('fair'),
            z.literal('good'),
            z.literal('very-good'),
            z.literal('excellent'),
            z.literal('mint'),
          ])
          .meta({
            description:
              'Condition: all,new,b-stock,used,non-functioning,all-but-new,poor,fair,good,very-good,excellent,mint',
          })
          .exactOptional(),
        currency: z
          .enum([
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
          ])
          .meta({ description: 'The currency to be used for the price filters' })
          .exactOptional(),
        decade: z.string().meta({ description: 'Decade: e.g. 1970s, early 70s' }).exactOptional(),
        exclude_auctions: z
          .boolean()
          .meta({ description: 'If true, exclude auctions' })
          .exactOptional(),
        finish: z
          .string()
          .meta({ description: 'Visual finish of the item, common for guitars' })
          .exactOptional(),
        handmade: z.boolean().meta({ description: 'Handmade items only' }).exactOptional(),
        item_city: z.string().meta({ description: 'City where item is located' }).exactOptional(),
        item_country: z
          .string()
          .meta({ description: 'DEPRECATED - Country code where item is located' })
          .exactOptional(),
        item_region: z
          .string()
          .meta({ description: 'Country code where item is located' })
          .exactOptional(),
        item_state: z
          .string()
          .meta({ description: 'State or region code where item is located' })
          .exactOptional(),
        listing_type: z
          .enum(['auctions', 'offers'])
          .meta({ description: 'Type of listing: auctions,offers' })
          .exactOptional(),
        local_pickup: z
          .boolean()
          .meta({ description: 'Only items that offer local pickup' })
          .exactOptional(),
        make: z
          .array(z.string())
          .meta({
            description:
              'Make(s)/brand of item (e.g. Fender). Can take a single value or an array.',
          })
          .exactOptional(),
        model: z
          .string()
          .meta({ description: 'Model of item (e.g. Stratocaster)' })
          .exactOptional(),
        must_not: z
          .string()
          .meta({ description: 'Search term negation. If you want to exclude a term, add it here' })
          .exactOptional(),
        not_ids: z
          .array(z.int())
          .meta({
            description: 'Listing ID negation. If you want to exclude a listing, add it here.',
          })
          .exactOptional(),
        preferred_seller: z
          .boolean()
          .meta({ description: 'If true, include only items by Reverb Preferred Sellers' })
          .exactOptional(),
        price_max: z
          .float32()
          .meta({ description: 'Maximum price of search results (USD)' })
          .exactOptional(),
        price_min: z
          .float32()
          .meta({ description: 'Minimum price of search results (USD)' })
          .exactOptional(),
        product_type: z
          .string()
          .meta({ description: 'Product type slug from /api/categories' })
          .exactOptional(),
        query: z.string().meta({ description: 'Search query.' }).exactOptional(),
        ships_to: z
          .string()
          .meta({ description: 'Limit search to items that ship to this country code' })
          .exactOptional(),
        shop: z.string().meta({ description: 'Slug of shop to search' }).exactOptional(),
        shop_id: z.string().meta({ description: 'ID of shop to search' }).exactOptional(),
        watchers_count_min: z
          .int()
          .meta({ description: 'Minimum number of watchers (used to find popular items)' })
          .exactOptional(),
        year_max: z.int().meta({ description: 'Maximum year of manufacture' }).exactOptional(),
        year_min: z.int().meta({ description: 'Minumum year of manufacture' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyFollowsShopsSlug: t.procedure.input(z.object({ slug: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyFollowsShopsSlug: t.procedure.input(z.object({ slug: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMyFollowsShopsSlug: t.procedure.input(z.object({ slug: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMyFollowsFollowId: t.procedure.input(z.object({ follow_id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyFollowsFollowIdAlert: t.procedure
    .input(z.object({ follow_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMyFollowsFollowIdAlert: t.procedure
    .input(z.object({ follow_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyListings: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        auction_price_max: z.float32().exactOptional(),
        category: z.string().exactOptional(),
        product_type: z.string().exactOptional(),
        conditions: z.array(z.string()).exactOptional(),
        decade: z.string().exactOptional(),
        finish: z.string().exactOptional(),
        handmade: z.boolean().exactOptional(),
        item_city: z.string().exactOptional(),
        item_country: z.string().exactOptional(),
        item_region: z.string().exactOptional(),
        item_state: z.string().exactOptional(),
        make: z.array(z.string()).exactOptional(),
        model: z.string().exactOptional(),
        must_not: z.string().exactOptional(),
        price_max: z.float32().exactOptional(),
        price_min: z.float32().exactOptional(),
        currency: z.string().exactOptional(),
        year_max: z.int().exactOptional(),
        year_min: z.int().exactOptional(),
        accepts_gift_cards: z.boolean().exactOptional(),
        preferred_seller: z.boolean().exactOptional(),
        shop: z.string().exactOptional(),
        shop_id: z.string().exactOptional(),
        listing_type: z.string().exactOptional(),
        ships_to: z.string().exactOptional(),
        exclude_auctions: z.boolean().exactOptional(),
        accepts_payment_plans: z.boolean().exactOptional(),
        watchers_count_min: z.int().exactOptional(),
        not_ids: z.array(z.string()).exactOptional(),
        local_pickup: z.boolean().exactOptional(),
        state: z.string().default('live').exactOptional(),
        sku: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyListingsDrafts: t.procedure
    .input(
      z.object({
        query: z.string().exactOptional(),
        auction_price_max: z.float32().exactOptional(),
        category: z.string().exactOptional(),
        product_type: z.string().exactOptional(),
        conditions: z.array(z.string()).exactOptional(),
        decade: z.string().exactOptional(),
        finish: z.string().exactOptional(),
        handmade: z.boolean().exactOptional(),
        item_city: z.string().exactOptional(),
        item_country: z.string().exactOptional(),
        item_region: z.string().exactOptional(),
        item_state: z.string().exactOptional(),
        make: z.array(z.string()).exactOptional(),
        model: z.string().exactOptional(),
        must_not: z.string().exactOptional(),
        price_max: z.float32().exactOptional(),
        price_min: z.float32().exactOptional(),
        currency: z.string().exactOptional(),
        year_max: z.int().exactOptional(),
        year_min: z.int().exactOptional(),
        accepts_gift_cards: z.boolean().exactOptional(),
        preferred_seller: z.boolean().exactOptional(),
        shop: z.string().exactOptional(),
        shop_id: z.string().exactOptional(),
        listing_type: z.string().exactOptional(),
        ships_to: z.string().exactOptional(),
        exclude_auctions: z.boolean().exactOptional(),
        accepts_payment_plans: z.boolean().exactOptional(),
        watchers_count_min: z.int().exactOptional(),
        not_ids: z.array(z.string()).exactOptional(),
        local_pickup: z.boolean().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyListingsNegotiations: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        per_page: z.int().default(24).exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putMyListingsSlugStateEnd: t.procedure
    .input(
      z.object({
        slug: z.string(),
        reason: z
          .enum(['not_sold', 'reverb_sale'])
          .meta({
            description:
              'The reason this listing is being ended. Valid reasons: ["not_sold", "reverb_sale"].',
          }),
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
      z.object({
        page: z.int().default(1).exactOptional(),
        per_page: z.int().default(24).exactOptional(),
        offset: z.int().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyNegotiationsId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyNegotiationsIdAccept: t.procedure
    .input(
      z.object({
        id: z.string(),
        message: z
          .string()
          .meta({ description: 'Message to include with accepted offer' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyNegotiationsIdCounter: t.procedure
    .input(
      z.object({
        id: z.string(),
        country_code: z.string().exactOptional(),
        layaway_terms_slug: z.string().exactOptional(),
        message: z
          .string()
          .meta({ description: 'Message to include with counter offer' })
          .exactOptional(),
        offer_items: z
          .array(
            z.object({ listing_id: z.string(), price: z.string(), shipping_price: z.string() }),
          )
          .exactOptional(),
        price: z
          .object({
            amount: z
              .string()
              .meta({
                description:
                  'The amount of money being expressed, as a POSIX-compliant decimal number',
              }),
            currency: z
              .enum(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN'])
              .meta({ description: 'The currency the money will be expressed in' }),
          })
          .exactOptional(),
        quantity: z.string().exactOptional(),
        recipient_id: z
          .string()
          .meta({
            description:
              'ID of the recipient of the offer. Required if you are the seller pushing an offer to a buyer.',
          })
          .exactOptional(),
        region_code: z.string().exactOptional(),
        shipping_price: z
          .object({
            amount: z
              .string()
              .meta({
                description:
                  'The amount of money being expressed, as a POSIX-compliant decimal number',
              }),
            currency: z
              .enum(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN'])
              .meta({ description: 'The currency the money will be expressed in' }),
          })
          .meta({ description: 'Shipping price (sellers only)' })
          .exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyNegotiationsIdDecline: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersAwaitingFeedback: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersBuyingAll: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersBuyingByUuidUuid: t.procedure.input(z.object({ uuid: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersBuyingUnpaid: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersBuyingId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyOrdersBuyingIdMarkReceived: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersSellingAll: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersSellingAwaitingShipment: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersSellingBuyerHistoryBuyerId: t.procedure
    .input(z.object({ buyer_id: z.string() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyOrdersSellingByUuidUuid: t.procedure.input(z.object({ uuid: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersSellingUnpaid: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyOrdersSellingId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMyOrdersSellingIdMarkPickedUp: t.procedure
    .input(
      z.object({
        id: z.string(),
        date: z.string().meta({ description: 'Date the item was picked up.' }).exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyOrdersSellingIdShip: t.procedure
    .input(
      z.object({
        id: z.string(),
        provider: z
          .string()
          .meta({
            description:
              'Shipping provider: One of UPS, USPS, FedEx, DHL Deutschland, DHLExpress, DHLGlobalMail, DHL, Canada Post, CanPar, Royal Mail, PostNL, Australia Post, EMS, La Poste - Colissimo, China Post, GLS, Parcelforce, Purolator, Interlogistica, Correos España, Ukraine Post, DPD Germany, DPD UK, DPD France, Hermes, TNT, Other',
          }),
        send_notification: z
          .boolean()
          .meta({ description: 'Should we send an email notification to the buyer' }),
        tracking_number: z
          .string()
          .meta({ description: 'Tracking number provided by the shipping provider' }),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postMyOrdersSellingOrderIdRefundRequests: t.procedure
    .input(z.object({ order_id: z.string() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyPaymentsSelling: t.procedure
    .input(
      z.object({
        page: z.int().default(1).exactOptional(),
        per_page: z.int().default(24).exactOptional(),
        offset: z.int().exactOptional(),
        created_start_date: z.string().exactOptional(),
        created_end_date: z.string().exactOptional(),
        updated_start_date: z.string().exactOptional(),
        updated_end_date: z.string().exactOptional(),
        order_id: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getMyPaymentsSellingId: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyPayouts: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyPayoutsIdLineItems: t.procedure.input(z.object({ id: z.string() })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyRefundRequestsSelling: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMyRefundRequestsSellingId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyViewedListings: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMyWishlist: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMyWishlistId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteMyWishlistId: t.procedure.input(z.object({ id: z.string() })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
