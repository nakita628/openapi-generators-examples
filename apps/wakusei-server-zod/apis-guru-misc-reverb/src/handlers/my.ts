import { os } from '@orpc/server'
import * as z from 'zod'

export const getMyAccount = os
  .route({
    method: 'GET',
    path: '/my/account',
    tags: ['my'],
    summary: 'Get account details',
    description: 'Get account details',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMyAccount = os
  .route({
    method: 'PUT',
    path: '/my/account',
    tags: ['my'],
    summary: 'Update account details',
    description: 'Update account details',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyAddresses = os
  .route({
    method: 'GET',
    path: '/my/addresses',
    tags: ['my'],
    summary: 'See all addresses in your address book',
    description: 'See all addresses in your address book',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMyAddresses = os
  .route({
    method: 'POST',
    path: '/my/addresses',
    tags: ['my'],
    summary: 'Create a new address in your address book',
    description: 'Create a new address in your address book',
    successStatus: 201,
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMyAddressesAddressId = os
  .route({
    method: 'PUT',
    path: '/my/addresses/{address_id}',
    tags: ['my'],
    summary: 'Update an existing address in your address book',
    description: 'Update an existing address in your address book',
  })
  .input(z.object({ address_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMyAddressesAddressId = os
  .route({
    method: 'DELETE',
    path: '/my/addresses/{address_id}',
    tags: ['my'],
    summary: 'Delete an existing address in your address book',
    description: 'Delete an existing address in your address book',
    successStatus: 204,
  })
  .input(z.object({ address_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyConversations = os
  .route({
    method: 'GET',
    path: '/my/conversations',
    tags: ['my'],
    summary: 'Get a list of your conversations',
    description: 'Get a list of your conversations',
  })
  .input(
    z.object({
      search: z.string().exactOptional(),
      unread_only: z.stringbool().exactOptional(),
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(24)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMyConversations = os
  .route({
    method: 'POST',
    path: '/my/conversations',
    tags: ['my'],
    summary: 'Start a conversation',
    description: 'Start a conversation',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMyConversationsConversationIdMessages = os
  .route({
    method: 'POST',
    path: '/my/conversations/{conversation_id}/messages',
    tags: ['my'],
    summary: 'Send a message',
    description: 'Send a message',
    successStatus: 201,
  })
  .input(z.object({ conversation_id: z.string(), body: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyConversationsId = os
  .route({
    method: 'GET',
    path: '/my/conversations/{id}',
    tags: ['my'],
    summary: 'Display conversation details with messages in natural time order (oldest to newest)',
    description:
      'Display conversation details with messages in natural time order (oldest to newest)',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMyConversationsId = os
  .route({
    method: 'PUT',
    path: '/my/conversations/{id}',
    tags: ['my'],
    summary: 'Mark a conversation read/unread',
    description: 'Mark a conversation read/unread',
  })
  .input(
    z.object({
      id: z.string(),
      read: z
        .boolean()
        .meta({ description: 'Should the conversation be marked as read' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyCounts = os
  .route({
    method: 'GET',
    path: '/my/counts',
    tags: ['my'],
    summary: 'Get your actionable status counts',
    description: 'Get your actionable status counts',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMyCuratedSetProductProductId = os
  .route({
    method: 'POST',
    path: '/my/curated_set/product/{product_id}',
    tags: ['my'],
    successStatus: 201,
  })
  .input(z.object({ product_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMyCuratedSetProductProductId = os
  .route({
    method: 'DELETE',
    path: '/my/curated_set/product/{product_id}',
    tags: ['my'],
    successStatus: 204,
  })
  .input(z.object({ product_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyFeed = os
  .route({
    method: 'GET',
    path: '/my/feed',
    tags: ['my'],
    summary: 'Get listings from your feed',
    description: 'Get listings from your feed',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyFeedCustomize = os
  .route({
    method: 'GET',
    path: '/my/feed/customize',
    tags: ['my'],
    summary: 'get your feed customization options',
    description: 'get your feed customization options',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyFeedGrid = os
  .route({
    method: 'GET',
    path: '/my/feed/grid',
    tags: ['my'],
    summary: 'get your feed',
    description: 'get your feed',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyFeedbackReceived = os
  .route({
    method: 'GET',
    path: '/my/feedback/received',
    tags: ['my'],
    summary: 'List of received feedback',
    description: 'List of received feedback',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyFeedbackSent = os
  .route({
    method: 'GET',
    path: '/my/feedback/sent',
    tags: ['my'],
    summary: 'List of sent feedback',
    description: 'List of sent feedback',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyFollows = os
  .route({
    method: 'GET',
    path: '/my/follows',
    tags: ['my'],
    summary: 'See what the user is following',
    description: 'See what the user is following',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyFollowsArticles = os
  .route({
    method: 'GET',
    path: '/my/follows/articles',
    tags: ['my'],
    summary: "Returns a user's ArticleCategoryFollows",
    description: "Returns a user's ArticleCategoryFollows",
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMyFollowsArticles = os
  .route({
    method: 'POST',
    path: '/my/follows/articles',
    tags: ['my'],
    summary: "Set a user's ArticleCategoryFollows",
    description: "Set a user's ArticleCategoryFollows",
    successStatus: 201,
  })
  .input(z.object({ category_uuids: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyFollowsBrandsSlug = os
  .route({
    method: 'GET',
    path: '/my/follows/brands/{slug}',
    tags: ['my'],
    summary: 'Follow status for a brand',
    description: 'Follow status for a brand',
  })
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMyFollowsBrandsSlug = os
  .route({
    method: 'POST',
    path: '/my/follows/brands/{slug}',
    tags: ['my'],
    summary: 'Follow a brand',
    description: 'Follow a brand',
    successStatus: 201,
  })
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMyFollowsBrandsSlug = os
  .route({
    method: 'DELETE',
    path: '/my/follows/brands/{slug}',
    tags: ['my'],
    summary: 'Unfollow a brand',
    description: 'Unfollow a brand',
    successStatus: 204,
  })
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyFollowsCategoriesCategorySubcategory = os
  .route({
    method: 'GET',
    path: '/my/follows/categories/{category}/{subcategory}',
    tags: ['my'],
    summary: 'Follow status for a subcategory',
    description: 'Follow status for a subcategory',
  })
  .input(z.object({ category: z.string(), subcategory: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMyFollowsCategoriesCategorySubcategory = os
  .route({
    method: 'POST',
    path: '/my/follows/categories/{category}/{subcategory}',
    tags: ['my'],
    summary: 'Follow a subcategory',
    description: 'Follow a subcategory',
    successStatus: 201,
  })
  .input(z.object({ category: z.string(), subcategory: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMyFollowsCategoriesCategorySubcategory = os
  .route({
    method: 'DELETE',
    path: '/my/follows/categories/{category}/{subcategory}',
    tags: ['my'],
    summary: 'Unfollow a subcategory',
    description: 'Unfollow a subcategory',
    successStatus: 204,
  })
  .input(z.object({ category: z.string(), subcategory: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyFollowsCategoriesIdentifier = os
  .route({
    method: 'GET',
    path: '/my/follows/categories/{identifier}',
    tags: ['my'],
    summary: 'Follow status for a category',
    description: 'Follow status for a category',
  })
  .input(z.object({ identifier: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMyFollowsCategoriesIdentifier = os
  .route({
    method: 'POST',
    path: '/my/follows/categories/{identifier}',
    tags: ['my'],
    summary: 'Follow a category',
    description: 'Follow a category',
    successStatus: 201,
  })
  .input(z.object({ identifier: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMyFollowsCategoriesIdentifier = os
  .route({
    method: 'DELETE',
    path: '/my/follows/categories/{identifier}',
    tags: ['my'],
    summary: 'Unfollow a category',
    description: 'Unfollow a category',
    successStatus: 204,
  })
  .input(z.object({ identifier: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMyFollowsCategoriesUuid = os
  .route({
    method: 'POST',
    path: '/my/follows/categories/{uuid}',
    tags: ['my'],
    summary: 'Follow a category',
    description: 'Follow a category',
    successStatus: 201,
  })
  .input(z.object({ uuid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyFollowsCollectionsSlug = os
  .route({
    method: 'GET',
    path: '/my/follows/collections/{slug}',
    tags: ['my'],
    summary: 'Follow status for a collection',
    description: 'Follow status for a collection',
  })
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMyFollowsCollectionsSlug = os
  .route({
    method: 'POST',
    path: '/my/follows/collections/{slug}',
    tags: ['my'],
    summary: 'Follow a collection',
    description: 'Follow a collection',
    successStatus: 201,
  })
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMyFollowsCollectionsSlug = os
  .route({
    method: 'DELETE',
    path: '/my/follows/collections/{slug}',
    tags: ['my'],
    summary: 'Unfollow a collection',
    description: 'Unfollow a collection',
    successStatus: 204,
  })
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyFollowsHandpickedSlug = os
  .route({
    method: 'GET',
    path: '/my/follows/handpicked/{slug}',
    tags: ['my'],
    summary: 'Follow status for a handpicked collection',
    description: 'Follow status for a handpicked collection',
  })
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMyFollowsHandpickedSlug = os
  .route({
    method: 'POST',
    path: '/my/follows/handpicked/{slug}',
    tags: ['my'],
    summary: 'Follow a handpicked collection',
    description: 'Follow a handpicked collection',
    successStatus: 201,
  })
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMyFollowsHandpickedSlug = os
  .route({
    method: 'DELETE',
    path: '/my/follows/handpicked/{slug}',
    tags: ['my'],
    summary: 'Unfollow a handpicked collection',
    description: 'Unfollow a handpicked collection',
    successStatus: 204,
  })
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyFollowsSearch = os
  .route({
    method: 'GET',
    path: '/my/follows/search',
    tags: ['my'],
    summary: 'Follow status for a search',
    description: 'Follow status for a search',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMyFollowsSearch = os
  .route({
    method: 'POST',
    path: '/my/follows/search',
    tags: ['my'],
    summary: 'Follow a search',
    description: 'Follow a search',
    successStatus: 201,
  })
  .input(
    z.object({
      accepts_gift_cards: z
        .boolean()
        .meta({ description: 'If true, include only items that accept gift cards' })
        .exactOptional(),
      accepts_payment_plans: z
        .boolean()
        .meta({ description: 'If true, only show items that can be purchased with a payment plan' })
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
          description: 'Make(s)/brand of item (e.g. Fender). Can take a single value or an array.',
        })
        .exactOptional(),
      model: z.string().meta({ description: 'Model of item (e.g. Stratocaster)' }).exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyFollowsShopsSlug = os
  .route({
    method: 'GET',
    path: '/my/follows/shops/{slug}',
    tags: ['my'],
    summary: 'Follow status for a shop',
    description: 'Follow status for a shop',
  })
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMyFollowsShopsSlug = os
  .route({
    method: 'POST',
    path: '/my/follows/shops/{slug}',
    tags: ['my'],
    summary: 'Follow a shop',
    description: 'Follow a shop',
    successStatus: 201,
  })
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMyFollowsShopsSlug = os
  .route({
    method: 'DELETE',
    path: '/my/follows/shops/{slug}',
    tags: ['my'],
    summary: 'Unfollow a shop',
    description: 'Unfollow a shop',
    successStatus: 204,
  })
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMyFollowsFollowId = os
  .route({
    method: 'DELETE',
    path: '/my/follows/{follow_id}',
    tags: ['my'],
    summary: 'Delete a follow',
    description: 'Delete a follow',
    successStatus: 204,
  })
  .input(z.object({ follow_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMyFollowsFollowIdAlert = os
  .route({
    method: 'POST',
    path: '/my/follows/{follow_id}/alert',
    tags: ['my'],
    successStatus: 201,
  })
  .input(z.object({ follow_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMyFollowsFollowIdAlert = os
  .route({
    method: 'DELETE',
    path: '/my/follows/{follow_id}/alert',
    tags: ['my'],
    successStatus: 204,
  })
  .input(z.object({ follow_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyListings = os
  .route({
    method: 'GET',
    path: '/my/listings',
    tags: ['my'],
    summary:
      'Retrieve a list of live listings for the seller. To search all listings specify state=all',
    description:
      'Retrieve a list of live listings for the seller. To search all listings specify state=all',
  })
  .input(
    z.object({
      query: z.string().exactOptional(),
      auction_price_max: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      category: z.string().exactOptional(),
      product_type: z.string().exactOptional(),
      conditions: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      decade: z.string().exactOptional(),
      finish: z.string().exactOptional(),
      handmade: z.stringbool().exactOptional(),
      item_city: z.string().exactOptional(),
      item_country: z.string().exactOptional(),
      item_region: z.string().exactOptional(),
      item_state: z.string().exactOptional(),
      make: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      model: z.string().exactOptional(),
      must_not: z.string().exactOptional(),
      price_max: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      price_min: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      currency: z.string().exactOptional(),
      year_max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      year_min: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      accepts_gift_cards: z.stringbool().exactOptional(),
      preferred_seller: z.stringbool().exactOptional(),
      shop: z.string().exactOptional(),
      shop_id: z.string().exactOptional(),
      listing_type: z.string().exactOptional(),
      ships_to: z.string().exactOptional(),
      exclude_auctions: z.stringbool().exactOptional(),
      accepts_payment_plans: z.stringbool().exactOptional(),
      watchers_count_min: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      not_ids: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      local_pickup: z.stringbool().exactOptional(),
      state: z.string().default('live').exactOptional(),
      sku: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyListingsDrafts = os
  .route({
    method: 'GET',
    path: '/my/listings/drafts',
    tags: ['my'],
    summary: 'Retrieve a list your draft listings',
    description: 'Retrieve a list your draft listings',
  })
  .input(
    z.object({
      query: z.string().exactOptional(),
      auction_price_max: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      category: z.string().exactOptional(),
      product_type: z.string().exactOptional(),
      conditions: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      decade: z.string().exactOptional(),
      finish: z.string().exactOptional(),
      handmade: z.stringbool().exactOptional(),
      item_city: z.string().exactOptional(),
      item_country: z.string().exactOptional(),
      item_region: z.string().exactOptional(),
      item_state: z.string().exactOptional(),
      make: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      model: z.string().exactOptional(),
      must_not: z.string().exactOptional(),
      price_max: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      price_min: z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .exactOptional(),
      currency: z.string().exactOptional(),
      year_max: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      year_min: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      accepts_gift_cards: z.stringbool().exactOptional(),
      preferred_seller: z.stringbool().exactOptional(),
      shop: z.string().exactOptional(),
      shop_id: z.string().exactOptional(),
      listing_type: z.string().exactOptional(),
      ships_to: z.string().exactOptional(),
      exclude_auctions: z.stringbool().exactOptional(),
      accepts_payment_plans: z.stringbool().exactOptional(),
      watchers_count_min: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      not_ids: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          ),
        )
        .exactOptional(),
      local_pickup: z.stringbool().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyListingsNegotiations = os
  .route({
    method: 'GET',
    path: '/my/listings/negotiations',
    tags: ['my'],
    summary: 'Get a list of active negotiations as a seller',
    description: 'Get a list of active negotiations as a seller',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(24)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMyListingsSlugStateEnd = os
  .route({
    method: 'PUT',
    path: '/my/listings/{slug}/state/end',
    tags: ['my'],
    summary: 'End a listing',
    description: 'End a listing',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyLists = os
  .route({
    method: 'GET',
    path: '/my/lists',
    tags: ['my'],
    summary: 'Get a list of your lists (wishlist, watch list, etc)',
    description: 'Get a list of your lists (wishlist, watch list, etc)',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyNegotiationsBuying = os
  .route({
    method: 'GET',
    path: '/my/negotiations/buying',
    tags: ['my'],
    summary: 'Get a list of active negotiations as a buyer',
    description: 'Get a list of active negotiations as a buyer',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(24)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyNegotiationsId = os
  .route({
    method: 'GET',
    path: '/my/negotiations/{id}',
    tags: ['my'],
    summary: 'Get offer details',
    description: 'Get offer details',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMyNegotiationsIdAccept = os
  .route({
    method: 'POST',
    path: '/my/negotiations/{id}/accept',
    tags: ['my'],
    summary: 'Accept an offer',
    description: 'Accept an offer',
    successStatus: 201,
  })
  .input(
    z.object({
      id: z.string(),
      message: z
        .string()
        .meta({ description: 'Message to include with accepted offer' })
        .exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMyNegotiationsIdCounter = os
  .route({
    method: 'POST',
    path: '/my/negotiations/{id}/counter',
    tags: ['my'],
    summary: 'Counter an offer',
    description: 'Counter an offer',
    successStatus: 201,
  })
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
        .array(z.object({ listing_id: z.string(), price: z.string(), shipping_price: z.string() }))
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMyNegotiationsIdDecline = os
  .route({
    method: 'POST',
    path: '/my/negotiations/{id}/decline',
    tags: ['my'],
    summary: 'Decline an offer',
    description: 'Decline an offer',
    successStatus: 201,
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyOrdersAwaitingFeedback = os
  .route({
    method: 'GET',
    path: '/my/orders/awaiting_feedback',
    tags: ['my'],
    summary: 'List of orders that need feedback',
    description: 'List of orders that need feedback',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyOrdersBuyingAll = os
  .route({
    method: 'GET',
    path: '/my/orders/buying/all',
    tags: ['my'],
    summary: 'Returns all orders, newest first.',
    description: 'Returns all orders, newest first.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyOrdersBuyingByUuidUuid = os
  .route({ method: 'GET', path: '/my/orders/buying/by_uuid/{uuid}', tags: ['my'] })
  .input(z.object({ uuid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyOrdersBuyingUnpaid = os
  .route({
    method: 'GET',
    path: '/my/orders/buying/unpaid',
    tags: ['my'],
    summary: 'Returns unpaid orders, newest first.',
    description: 'Returns unpaid orders, newest first.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyOrdersBuyingId = os
  .route({
    method: 'GET',
    path: '/my/orders/buying/{id}',
    tags: ['my'],
    summary: 'Returns order details for a buyer',
    description: 'Returns order details for a buyer',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMyOrdersBuyingIdMarkReceived = os
  .route({
    method: 'POST',
    path: '/my/orders/buying/{id}/mark_received',
    tags: ['my'],
    summary: 'Marks an order as received by the buyer',
    description: 'Marks an order as received by the buyer',
    successStatus: 201,
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyOrdersSellingAll = os
  .route({
    method: 'GET',
    path: '/my/orders/selling/all',
    tags: ['my'],
    summary: 'Get all seller orders, newest first.',
    description: 'Get all seller orders, newest first.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyOrdersSellingAwaitingShipment = os
  .route({
    method: 'GET',
    path: '/my/orders/selling/awaiting_shipment',
    tags: ['my'],
    summary: 'Get unpaid seller orders, newest first.',
    description: 'Get unpaid seller orders, newest first.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyOrdersSellingBuyerHistoryBuyerId = os
  .route({
    method: 'GET',
    path: '/my/orders/selling/buyer_history/{buyer_id}',
    tags: ['my'],
    summary: 'See previous orders from buyer',
    description: 'See previous orders from buyer',
  })
  .input(z.object({ buyer_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyOrdersSellingByUuidUuid = os
  .route({ method: 'GET', path: '/my/orders/selling/by_uuid/{uuid}', tags: ['my'] })
  .input(z.object({ uuid: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyOrdersSellingUnpaid = os
  .route({
    method: 'GET',
    path: '/my/orders/selling/unpaid',
    tags: ['my'],
    summary: 'Get unpaid seller orders, newest first.',
    description: 'Get unpaid seller orders, newest first.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyOrdersSellingId = os
  .route({
    method: 'GET',
    path: '/my/orders/selling/{id}',
    tags: ['my'],
    summary: 'Returns order details for a seller',
    description: 'Returns order details for a seller',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMyOrdersSellingIdMarkPickedUp = os
  .route({
    method: 'POST',
    path: '/my/orders/selling/{id}/mark_picked_up',
    tags: ['my'],
    summary: 'Marks an order as picked up',
    description: 'Marks an order as picked up',
    successStatus: 201,
  })
  .input(
    z.object({
      id: z.string(),
      date: z.string().meta({ description: 'Date the item was picked up.' }).exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMyOrdersSellingIdShip = os
  .route({
    method: 'POST',
    path: '/my/orders/selling/{id}/ship',
    tags: ['my'],
    summary: 'Marks an order as shipped',
    description: 'Marks an order as shipped',
    successStatus: 201,
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMyOrdersSellingOrderIdRefundRequests = os
  .route({
    method: 'POST',
    path: '/my/orders/selling/{order_id}/refund_requests',
    tags: ['my'],
    summary: 'Initiate a refund for a sold order',
    description: 'Initiate a refund for a sold order',
    successStatus: 201,
  })
  .input(z.object({ order_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyPaymentsSelling = os
  .route({
    method: 'GET',
    path: '/my/payments/selling',
    tags: ['my'],
    summary: 'Get payments',
    description: 'Get payments',
  })
  .input(
    z.object({
      page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(1)
        .exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .default(24)
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      created_start_date: z.string().exactOptional(),
      created_end_date: z.string().exactOptional(),
      updated_start_date: z.string().exactOptional(),
      updated_end_date: z.string().exactOptional(),
      order_id: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyPaymentsSellingId = os
  .route({
    method: 'GET',
    path: '/my/payments/selling/{id}',
    tags: ['my'],
    summary: 'Get payment',
    description: 'Get payment',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyPayouts = os
  .route({
    method: 'GET',
    path: '/my/payouts',
    tags: ['my'],
    summary: 'Get a list of payouts',
    description: 'Get a list of payouts',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyPayoutsIdLineItems = os
  .route({
    method: 'GET',
    path: '/my/payouts/{id}/line_items',
    tags: ['my'],
    summary: 'Read the line items of a payout',
    description: 'Read the line items of a payout',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyRefundRequestsSelling = os
  .route({
    method: 'GET',
    path: '/my/refund_requests/selling',
    tags: ['my'],
    summary: 'Get a list of refund requests as a seller',
    description: 'Get a list of refund requests as a seller',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMyRefundRequestsSellingId = os
  .route({
    method: 'PUT',
    path: '/my/refund_requests/selling/{id}',
    tags: ['my'],
    summary: 'Update a refund request for a sold order',
    description: 'Update a refund request for a sold order',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyViewedListings = os
  .route({
    method: 'GET',
    path: '/my/viewed_listings',
    tags: ['my'],
    summary: 'Get a list of your recently viewed listings.',
    description: 'Get a list of your recently viewed listings.',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyWishlist = os
  .route({
    method: 'GET',
    path: '/my/wishlist',
    tags: ['my'],
    summary: 'Get a list of wishlisted items',
    description: 'Get a list of wishlisted items',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putMyWishlistId = os
  .route({
    method: 'PUT',
    path: '/my/wishlist/{id}',
    tags: ['my'],
    summary: 'Add a listing to your wishlist',
    description: 'Add a listing to your wishlist',
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMyWishlistId = os
  .route({
    method: 'DELETE',
    path: '/my/wishlist/{id}',
    tags: ['my'],
    summary: 'Remove a listing from your wishlist',
    description: 'Remove a listing from your wishlist',
    successStatus: 204,
  })
  .input(z.object({ id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
