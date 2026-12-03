import { os } from '@orpc/server'
import { type } from 'arktype'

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
    type({
      'currency?': type('string').describe('The currency preference for the account'),
      'first_name?': type('string').describe('The first name of the account holder'),
      'last_name?': type('string').describe('The last name of the account holder'),
      'locale_code?': type('string').describe('The locale code for the account'),
      'shipping_region_code?': type('string').describe(
        'The shipping region preference for the account',
      ),
      'third_party_ad_data_consent?': type('boolean').describe(
        'The privacy setting preference for the account',
      ),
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
  .input(type({ address_id: type('string') }))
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
  .input(type({ address_id: type('string') }))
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
    type({
      'search?': type('string'),
      'unread_only?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      body: type('string').describe('The body of the message'),
      'cloudinary_photos?': type('string[]').describe(
        'An array of cloudinary data hashes (Reverb internal use only).',
      ),
      'listing_id?': type('number.integer').describe('The id of the listing being discussed'),
      'recipient_id?': type('number.integer').describe(
        'The id of the user you are trying to contact',
      ),
      'recipient_uuid?': type('string').describe('The uuid of the user you are trying to contact'),
      'shop_id?': type('string').describe('The id of the shop you are trying to contact'),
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
  .input(type({ conversation_id: type('string'), body: type('string') }))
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      'read?': type('boolean').describe('Should the conversation be marked as read'),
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
  .input(type({ product_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMyCuratedSetProductProductId = os
  .route({
    method: 'DELETE',
    path: '/my/curated_set/product/{product_id}',
    tags: ['my'],
    successStatus: 204,
  })
  .input(type({ product_id: type('string') }))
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
  .input(type({ category_uuids: 'string' }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyFollowsBrandsSlug = os
  .route({
    method: 'GET',
    path: '/my/follows/brands/{slug}',
    tags: ['my'],
    summary: 'Follow status for a brand',
    description: 'Follow status for a brand',
  })
  .input(type({ slug: type('string') }))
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
  .input(type({ slug: type('string') }))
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
  .input(type({ slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyFollowsCategoriesCategorySubcategory = os
  .route({
    method: 'GET',
    path: '/my/follows/categories/{category}/{subcategory}',
    tags: ['my'],
    summary: 'Follow status for a subcategory',
    description: 'Follow status for a subcategory',
  })
  .input(type({ category: type('string'), subcategory: type('string') }))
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
  .input(type({ category: type('string'), subcategory: type('string') }))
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
  .input(type({ category: type('string'), subcategory: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyFollowsCategoriesIdentifier = os
  .route({
    method: 'GET',
    path: '/my/follows/categories/{identifier}',
    tags: ['my'],
    summary: 'Follow status for a category',
    description: 'Follow status for a category',
  })
  .input(type({ identifier: type('string') }))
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
  .input(type({ identifier: type('string') }))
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
  .input(type({ identifier: type('string') }))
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
  .input(type({ uuid: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyFollowsCollectionsSlug = os
  .route({
    method: 'GET',
    path: '/my/follows/collections/{slug}',
    tags: ['my'],
    summary: 'Follow status for a collection',
    description: 'Follow status for a collection',
  })
  .input(type({ slug: type('string') }))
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
  .input(type({ slug: type('string') }))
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
  .input(type({ slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyFollowsHandpickedSlug = os
  .route({
    method: 'GET',
    path: '/my/follows/handpicked/{slug}',
    tags: ['my'],
    summary: 'Follow status for a handpicked collection',
    description: 'Follow status for a handpicked collection',
  })
  .input(type({ slug: type('string') }))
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
  .input(type({ slug: type('string') }))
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
  .input(type({ slug: type('string') }))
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
    type({
      'accepts_gift_cards?': type('boolean').describe(
        'If true, include only items that accept gift cards',
      ),
      'accepts_payment_plans?': type('boolean').describe(
        'If true, only show items that can be purchased with a payment plan',
      ),
      'auction_price_max?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Maximum current auction price'),
      'category?': type('string').describe('Category slug from /api/categories'),
      'conditions?': type(
        "'all' | 'new' | 'b-stock' | 'used' | 'non-functioning' | 'all-but-new' | 'poor' | 'fair' | 'good' | 'very-good' | 'excellent' | 'mint'",
      ).describe(
        'Condition: all,new,b-stock,used,non-functioning,all-but-new,poor,fair,good,very-good,excellent,mint',
      ),
      'currency?': type
        .enumerated(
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
        )
        .describe('The currency to be used for the price filters'),
      'decade?': type('string').describe('Decade: e.g. 1970s, early 70s'),
      'exclude_auctions?': type('boolean').describe('If true, exclude auctions'),
      'finish?': type('string').describe('Visual finish of the item, common for guitars'),
      'handmade?': type('boolean').describe('Handmade items only'),
      'item_city?': type('string').describe('City where item is located'),
      'item_country?': type('string').describe('DEPRECATED - Country code where item is located'),
      'item_region?': type('string').describe('Country code where item is located'),
      'item_state?': type('string').describe('State or region code where item is located'),
      'listing_type?': type("'auctions' | 'offers'").describe('Type of listing: auctions,offers'),
      'local_pickup?': type('boolean').describe('Only items that offer local pickup'),
      'make?': type('string[]').describe(
        'Make(s)/brand of item (e.g. Fender). Can take a single value or an array.',
      ),
      'model?': type('string').describe('Model of item (e.g. Stratocaster)'),
      'must_not?': type('string').describe(
        'Search term negation. If you want to exclude a term, add it here',
      ),
      'not_ids?': type('number.integer[]').describe(
        'Listing ID negation. If you want to exclude a listing, add it here.',
      ),
      'preferred_seller?': type('boolean').describe(
        'If true, include only items by Reverb Preferred Sellers',
      ),
      'price_max?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Maximum price of search results (USD)'),
      'price_min?': type('number')
        .atLeast(-3.4028234663852886e38)
        .atMost(3.4028234663852886e38)
        .describe('Minimum price of search results (USD)'),
      'product_type?': type('string').describe('Product type slug from /api/categories'),
      'query?': type('string').describe('Search query.'),
      'ships_to?': type('string').describe('Limit search to items that ship to this country code'),
      'shop?': type('string').describe('Slug of shop to search'),
      'shop_id?': type('string').describe('ID of shop to search'),
      'watchers_count_min?': type('number.integer').describe(
        'Minimum number of watchers (used to find popular items)',
      ),
      'year_max?': type('number.integer').describe('Maximum year of manufacture'),
      'year_min?': type('number.integer').describe('Minumum year of manufacture'),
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
  .input(type({ slug: type('string') }))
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
  .input(type({ slug: type('string') }))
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
  .input(type({ slug: type('string') }))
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
  .input(type({ follow_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postMyFollowsFollowIdAlert = os
  .route({
    method: 'POST',
    path: '/my/follows/{follow_id}/alert',
    tags: ['my'],
    successStatus: 201,
  })
  .input(type({ follow_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteMyFollowsFollowIdAlert = os
  .route({
    method: 'DELETE',
    path: '/my/follows/{follow_id}/alert',
    tags: ['my'],
    successStatus: 204,
  })
  .input(type({ follow_id: type('string') }))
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
    type({
      'query?': type('string'),
      'auction_price_max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'category?': type('string'),
      'product_type?': type('string'),
      'conditions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'decade?': type('string'),
      'finish?': type('string'),
      'handmade?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'item_city?': type('string'),
      'item_country?': type('string'),
      'item_region?': type('string'),
      'item_state?': type('string'),
      'make?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'model?': type('string'),
      'must_not?': type('string'),
      'price_max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'price_min?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'currency?': type('string'),
      'year_max?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'year_min?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'accepts_gift_cards?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'preferred_seller?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shop?': type('string'),
      'shop_id?': type('string'),
      'listing_type?': type('string'),
      'ships_to?': type('string'),
      'exclude_auctions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'accepts_payment_plans?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'watchers_count_min?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'not_ids?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'local_pickup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'state?': type('string'),
      'sku?': type('string'),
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
    type({
      'query?': type('string'),
      'auction_price_max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'category?': type('string'),
      'product_type?': type('string'),
      'conditions?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'decade?': type('string'),
      'finish?': type('string'),
      'handmade?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'item_city?': type('string'),
      'item_country?': type('string'),
      'item_region?': type('string'),
      'item_state?': type('string'),
      'make?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'model?': type('string'),
      'must_not?': type('string'),
      'price_max?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'price_min?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
      'currency?': type('string'),
      'year_max?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'year_min?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'accepts_gift_cards?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'preferred_seller?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'shop?': type('string'),
      'shop_id?': type('string'),
      'listing_type?': type('string'),
      'ships_to?': type('string'),
      'exclude_auctions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'accepts_payment_plans?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'watchers_count_min?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'not_ids?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'local_pickup?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    type({
      slug: type('string'),
      reason: type("'not_sold' | 'reverb_sale'").describe(
        'The reason this listing is being ended. Valid reasons: ["not_sold", "reverb_sale"].',
      ),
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
  .input(type({ id: type('string') }))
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
    type({
      id: type('string'),
      'message?': type('string').describe('Message to include with accepted offer'),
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
    type({
      id: type('string'),
      'country_code?': type('string'),
      'layaway_terms_slug?': type('string'),
      'message?': type('string').describe('Message to include with counter offer'),
      'offer_items?': type(
        type({ listing_id: 'string', price: 'string', shipping_price: 'string' }),
      ).array(),
      'price?': type({
        amount: type('string').describe(
          'The amount of money being expressed, as a POSIX-compliant decimal number',
        ),
        currency: type("'USD' | 'CAD' | 'EUR' | 'GBP' | 'AUD' | 'JPY' | 'NZD' | 'MXN'").describe(
          'The currency the money will be expressed in',
        ),
      }),
      'quantity?': type('string'),
      'recipient_id?': type('string').describe(
        'ID of the recipient of the offer. Required if you are the seller pushing an offer to a buyer.',
      ),
      'region_code?': type('string'),
      'shipping_price?': type({
        amount: type('string').describe(
          'The amount of money being expressed, as a POSIX-compliant decimal number',
        ),
        currency: type("'USD' | 'CAD' | 'EUR' | 'GBP' | 'AUD' | 'JPY' | 'NZD' | 'MXN'").describe(
          'The currency the money will be expressed in',
        ),
      }).describe('Shipping price (sellers only)'),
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
  .input(type({ id: type('string') }))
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
  .input(type({ uuid: type('string') }))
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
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
  .input(type({ buyer_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getMyOrdersSellingByUuidUuid = os
  .route({ method: 'GET', path: '/my/orders/selling/by_uuid/{uuid}', tags: ['my'] })
  .input(type({ uuid: type('string') }))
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
  .input(type({ id: type('string') }))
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
    type({ id: type('string'), 'date?': type('string').describe('Date the item was picked up.') }),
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
    type({
      id: type('string'),
      provider: type('string').describe(
        'Shipping provider: One of UPS, USPS, FedEx, DHL Deutschland, DHLExpress, DHLGlobalMail, DHL, Canada Post, CanPar, Royal Mail, PostNL, Australia Post, EMS, La Poste - Colissimo, China Post, GLS, Parcelforce, Purolator, Interlogistica, Correos España, Ukraine Post, DPD Germany, DPD UK, DPD France, Hermes, TNT, Other',
      ),
      send_notification: type('boolean').describe(
        'Should we send an email notification to the buyer',
      ),
      tracking_number: type('string').describe('Tracking number provided by the shipping provider'),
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
  .input(type({ order_id: type('string') }))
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
    type({
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'per_page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'created_start_date?': type('string'),
      'created_end_date?': type('string'),
      'updated_start_date?': type('string'),
      'updated_end_date?': type('string'),
      'order_id?': type('string'),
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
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
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
