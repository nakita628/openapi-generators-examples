import { oc } from '@orpc/contract'
import * as v from 'valibot'

export const contract = {
  getArticles: oc.route({ method: 'GET', path: '/articles', tags: ['articles'] }).input(
    v.object({
      page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      ),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer' }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
            ),
            '24',
          ),
          v.metadata({ default: 24 }),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      query: v.optional(v.string()),
      exclude_featured: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
    }),
  ),
  getArticlesCategories: oc.route({
    method: 'GET',
    path: '/articles/categories',
    tags: ['articles'],
    summary: 'List of all article categories',
    description: 'List of all article categories',
  }),
  getCategories: oc.route({
    method: 'GET',
    path: '/categories',
    tags: ['categories'],
    summary: 'List of supported product categories',
    description: 'List of supported product categories',
  }),
  getCategoriesFlat: oc.route({ method: 'GET', path: '/categories/flat', tags: ['categories'] }),
  getCategoriesTaxonomy: oc.route({
    method: 'GET',
    path: '/categories/taxonomy',
    tags: ['categories'],
    summary: 'Full taxonomy tree of categories including middle categories',
    description: 'Full taxonomy tree of categories including middle categories',
  }),
  getCategoriesProductTypeCategory: oc
    .route({
      method: 'GET',
      path: '/categories/{product_type}/{category}',
      tags: ['categories'],
      summary: 'Get subcategory details',
      description: 'Get subcategory details',
    })
    .input(v.object({ product_type: v.string(), category: v.string() })),
  getCategoriesUuid: oc
    .route({
      method: 'GET',
      path: '/categories/{uuid}',
      tags: ['categories'],
      summary: 'Get category details',
      description: 'Get category details',
    })
    .input(v.object({ uuid: v.string() })),
  getComparisonShoppingPages: oc.route({
    method: 'GET',
    path: '/comparison_shopping_pages',
    tags: ['comparison_shopping_pages'],
    summary: 'Returns a set of comparison shopping pages based on the current params',
    description: 'Returns a set of comparison shopping pages based on the current params',
  }),
  getComparisonShoppingPagesFind: oc
    .route({
      method: 'GET',
      path: '/comparison_shopping_pages/find',
      tags: ['comparison_shopping_pages'],
      summary: 'Show comparison shopping page',
      description: 'Show comparison shopping page',
    })
    .input(v.object({ id: v.optional(v.string()), slug: v.optional(v.string()) })),
  getComparisonShoppingPagesId: oc
    .route({
      method: 'GET',
      path: '/comparison_shopping_pages/{id}',
      tags: ['comparison_shopping_pages'],
    })
    .input(v.object({ id: v.string() })),
  getComparisonShoppingPagesIdListings: oc
    .route({
      method: 'GET',
      path: '/comparison_shopping_pages/{id}/listings',
      tags: ['comparison_shopping_pages'],
      summary: 'Return new or used listings for a comparison shopping page',
      description: 'Return new or used listings for a comparison shopping page',
    })
    .input(
      v.object({
        id: v.string(),
        condition: v.string(),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '24',
            ),
            v.metadata({ default: 24 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
  getComparisonShoppingPagesIdReviews: oc
    .route({
      method: 'GET',
      path: '/comparison_shopping_pages/{id}/reviews',
      tags: ['comparison_shopping_pages'],
      summary: 'View reviews of a comparison shopping page',
      description: 'View reviews of a comparison shopping page',
    })
    .input(v.object({ id: v.string() })),
  postConversationsConversationIdOffer: oc
    .route({
      method: 'POST',
      path: '/conversations/{conversation_id}/offer',
      tags: ['conversations'],
      summary: 'Make an offer to the other participant in the conversation',
      description: 'Make an offer to the other participant in the conversation',
      successStatus: 201,
    })
    .input(
      v.object({
        conversation_id: v.string(),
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
    ),
  postConversationsIdOffer: oc
    .route({
      method: 'POST',
      path: '/conversations/{id}/offer',
      tags: ['conversations'],
      summary: 'Make an offer to the other participant in the conversation',
      description: 'Make an offer to the other participant in the conversation',
      successStatus: 201,
    })
    .input(
      v.object({
        id: v.string(),
        message: v.optional(
          v.pipe(v.string(), v.description('Message to include with counter offer')),
        ),
        price: v.pipe(v.string(), v.description('Offer price')),
        shipping_price: v.optional(
          v.pipe(v.string(), v.description('Shipping price (sellers only)')),
        ),
      }),
    ),
  getCountries: oc.route({
    method: 'GET',
    path: '/countries',
    tags: ['countries'],
    summary: 'Retrieve a list of country codes with corresponding subregions',
    description: 'Retrieve a list of country codes with corresponding subregions',
  }),
  getCsps: oc.route({
    method: 'GET',
    path: '/csps',
    tags: ['csps'],
    summary: 'Returns a set of comparison shopping pages based on the current params',
    description: 'Returns a set of comparison shopping pages based on the current params',
  }),
  getCspsCategories: oc.route({ method: 'GET', path: '/csps/categories', tags: ['csps'] }),
  getCspsFind: oc
    .route({
      method: 'GET',
      path: '/csps/find',
      tags: ['csps'],
      summary: 'Show comparison shopping page',
      description: 'Show comparison shopping page',
    })
    .input(v.object({ id: v.optional(v.string()), slug: v.optional(v.string()) })),
  getCspsId: oc
    .route({ method: 'GET', path: '/csps/{id}', tags: ['csps'] })
    .input(v.object({ id: v.string() })),
  getCuratedSetsSlug: oc
    .route({ method: 'GET', path: '/curated_sets/{slug}', tags: ['curated_sets'] })
    .input(v.object({ slug: v.string() })),
  getCurrenciesDisplay: oc.route({
    method: 'GET',
    path: '/currencies/display',
    tags: ['currencies'],
    summary: 'List of supported display currencies for browsing listings',
    description: 'List of supported display currencies for browsing listings',
  }),
  getCurrenciesListing: oc.route({
    method: 'GET',
    path: '/currencies/listing',
    tags: ['currencies'],
    summary: 'List of supported listing currencies for shops',
    description: 'List of supported listing currencies for shops',
  }),
  getFeedbackFeedbackId: oc
    .route({
      method: 'GET',
      path: '/feedback/{feedback_id}',
      tags: ['feedback'],
      summary: 'Feedback details',
      description: 'Feedback details',
    })
    .input(v.object({ feedback_id: v.string() })),
  getHandpickedSlug: oc
    .route({
      method: 'GET',
      path: '/handpicked/{slug}',
      tags: ['handpicked'],
      summary: 'Get results from a handpicked collection',
      description: 'Get results from a handpicked collection',
    })
    .input(
      v.object({
        slug: v.string(),
        query: v.optional(v.string()),
        auction_price_max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        category: v.optional(v.string()),
        product_type: v.optional(v.string()),
        conditions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        decade: v.optional(v.string()),
        finish: v.optional(v.string()),
        handmade: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        item_city: v.optional(v.string()),
        item_country: v.optional(v.string()),
        item_region: v.optional(v.string()),
        item_state: v.optional(v.string()),
        make: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        model: v.optional(v.string()),
        must_not: v.optional(v.string()),
        price_max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        price_min: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        currency: v.optional(v.string()),
        year_max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        year_min: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        accepts_gift_cards: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        preferred_seller: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        shop: v.optional(v.string()),
        shop_id: v.optional(v.string()),
        listing_type: v.optional(v.string()),
        ships_to: v.optional(v.string()),
        exclude_auctions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        accepts_payment_plans: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        watchers_count_min: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        not_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        local_pickup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '24',
            ),
            v.metadata({ default: 24 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
  getListingConditions: oc.route({
    method: 'GET',
    path: '/listing_conditions',
    tags: ['listing_conditions'],
    summary: 'List of supported product conditions',
    description: 'List of supported product conditions',
  }),
  getListings: oc
    .route({
      method: 'GET',
      path: '/listings',
      tags: ['listings'],
      summary:
        'Default search of listings includes only used & handmade. Add a filter to view all listings or use the /listings/all endpoint.',
      description:
        'Default search of listings includes only used & handmade. Add a filter to view all listings or use the /listings/all endpoint.',
    })
    .input(
      v.object({
        query: v.optional(v.string()),
        auction_price_max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        category: v.optional(v.string()),
        product_type: v.optional(v.string()),
        conditions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        decade: v.optional(v.string()),
        finish: v.optional(v.string()),
        handmade: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        item_city: v.optional(v.string()),
        item_country: v.optional(v.string()),
        item_region: v.optional(v.string()),
        item_state: v.optional(v.string()),
        make: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        model: v.optional(v.string()),
        must_not: v.optional(v.string()),
        price_max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        price_min: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        currency: v.optional(v.string()),
        year_max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        year_min: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        accepts_gift_cards: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        preferred_seller: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        shop: v.optional(v.string()),
        shop_id: v.optional(v.string()),
        listing_type: v.optional(v.string()),
        ships_to: v.optional(v.string()),
        exclude_auctions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        accepts_payment_plans: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        watchers_count_min: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        not_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        local_pickup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '24',
            ),
            v.metadata({ default: 24 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
  postListings: oc
    .route({
      method: 'POST',
      path: '/listings',
      tags: ['listings'],
      summary: 'Create a listing',
      description: 'Create a listing',
      successStatus: 201,
    })
    .input(
      v.partial(
        v.object({
          categories: v.array(
            v.partial(
              v.object({
                uuid: v.pipe(v.string(), v.description('UUID of the category for this listing.')),
              }),
            ),
          ),
          condition: v.pipe(
            v.object({
              uuid: v.pipe(
                v.picklist([
                  'fbf35668-96a0-4baa-bcde-ab18d6b1b329',
                  '6a9dfcad-600b-46c8-9e08-ce6e5057921e',
                  '98777886-76d0-44c8-865e-bb40e669e934',
                  'f7a3f48c-972a-44c6-b01a-0cd27488d3f6',
                  'ae4d9114-1bd7-4ec5-a4ba-6653af5ac84d',
                  'df268ad1-c462-4ba6-b6db-e007e23922ea',
                  'ac5b9c1e-dc78-466d-b0b3-7cf712967a48',
                  '6db7df88-293b-4017-a1c1-cdb5e599fa1a',
                  '9225283f-60c2-4413-ad18-1f5eba7a856f',
                  '7c3f45de-2ae0-4c81-8400-fdb6b1d74890',
                ]),
                v.description('Condition UUID'),
              ),
            }),
            v.description('Condition'),
          ),
          description: v.pipe(
            v.string(),
            v.description('Product description. Please keep formatting to a minimum.'),
          ),
          exclusive_channel: v.pipe(
            v.picklist(['seller_site', 'reverb', 'none']),
            v.description(
              "Currently for users of seller sites only, this allows you to have a listing available only to your seller site by setting this to 'seller_site'",
            ),
          ),
          finish: v.pipe(v.string(), v.description("Finish, e.g. 'Sunburst'")),
          has_inventory: v.pipe(v.boolean(), v.description('Set true if selling more than one')),
          inventory: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Number of items available for sale. Reverb will increment and decrement automatically.',
            ),
          ),
          location: v.partial(
            v.object({
              country_code: v.pipe(v.string(), v.description('Ex: US')),
              locality: v.pipe(v.string(), v.description('Ex: Chicago')),
              region: v.pipe(v.string(), v.description('Ex: IL')),
            }),
          ),
          make: v.pipe(v.string(), v.description('ex: Fender, Gibson')),
          model: v.pipe(v.string(), v.description('ex: Stratocaster, SG')),
          multi_item: v.pipe(
            v.boolean(),
            v.description('Specifies if the listing is a bundle of multiple individual items'),
          ),
          offers_enabled: v.pipe(
            v.boolean(),
            v.description('Whether the listing accepts negotiated offers (default: true)'),
          ),
          origin_country_code: v.pipe(
            v.string(),
            v.description('Country of origin/manufacture, ISO code (e.g: US)'),
          ),
          photos: v.pipe(
            v.array(v.string()),
            v.description("An array of image URLs. Ex: ['http://my.site.com/image.jpg']"),
          ),
          preorder_info: v.pipe(
            v.object({
              lead_time: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The amount of time before the item will be ready to ship. When lead_time is submitted it is converted into days and added to the current date to produce `estimated_ship_date` in the response body of the request.',
                  ),
                ),
              ),
              lead_time_unit: v.pipe(
                v.picklist(['days', 'weeks']),
                v.description('The unit of time which lead_time is measured in'),
              ),
              ship_date: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The date the item will be available to ship. In the response body of the request, `estimated_ship_date`, will be the same as ship_date. Date must be ISO8601 format - e.g: 2015-04-09T10:52:23-00:00.',
                  ),
                ),
              ),
            }),
            v.description(
              'Create or update a preorder listing. Requires opt-in. Please contact sales@reverb.com if you would like to activate this feature.',
            ),
          ),
          price: v.object({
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
          prop_65_warning: v.pipe(
            v.string(),
            v.description(
              "If your listing contains chemicals that are required to be reported under California Prop 65, please provide your warning statement. We will add the required 'Warning' label and link to California's information page, so you only need to provide the body of the warning. For more information, see https://www.p65warnings.ca.gov/new-proposition-65-warnings",
            ),
          ),
          publish: v.pipe(v.boolean(), v.description('Publish your listing if draft')),
          seller: v.partial(v.object({ paypal_email: v.string() })),
          seller_cost: v.pipe(
            v.string(),
            v.description(
              'Cost of goods in your currency as a POSIX-compliant decimal number (internal use only, not shown to buyers)',
            ),
          ),
          shipping: v.partial(
            v.object({
              local: v.pipe(v.boolean(), v.description('True if you offer local pickup')),
              rates: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      rate: v.object({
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
                      region_code: v.pipe(
                        v.string(),
                        v.description(
                          'Country code or subregion/superregion code. Full list of codes at /api/shipping/regions',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('List of shipping rates. Set to null to clear rates.'),
              ),
            }),
          ),
          shipping_profile_id: v.pipe(v.string(), v.description("id of a shop's shipping profile")),
          shipping_profile_name: v.pipe(
            v.string(),
            v.description('DEPRECATED, please use shipping_profile_id. Name of a shipping profile'),
          ),
          sku: v.pipe(v.string(), v.description('Unique identifier for product')),
          sold_as_is: v.pipe(
            v.boolean(),
            v.description('This item is sold As-Is and cannot be returned'),
          ),
          storage_location: v.pipe(
            v.string(),
            v.description(
              'Internal note used by sellers to back reference their catalog system when entering a listing',
            ),
          ),
          tax_exempt: v.pipe(v.boolean(), v.description('Listing is exempt from taxes / VAT')),
          title: v.pipe(v.string(), v.description('Title of your listing')),
          upc: v.pipe(v.string(), v.description('Valid UPC code')),
          upc_does_not_apply: v.pipe(
            v.boolean(),
            v.description(
              'True if a brand new product has no UPC code, ie for a handmade or custom item',
            ),
          ),
          videos: v.pipe(
            v.array(v.object({ link: v.pipe(v.string(), v.description('Valid YouTube url')) })),
            v.description('List of YouTube video urls. Note: ONLY ONE ALLOWED'),
          ),
          year: v.pipe(
            v.string(),
            v.description('Supports many formats. Ex: 1979, mid-70s, late 90s'),
          ),
        }),
      ),
    ),
  getListingsAll: oc
    .route({
      method: 'GET',
      path: '/listings/all',
      tags: ['listings'],
      summary: 'All listings including used, handmade, and brand new',
      description: 'All listings including used, handmade, and brand new',
    })
    .input(
      v.object({
        query: v.optional(v.string()),
        auction_price_max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        category: v.optional(v.string()),
        product_type: v.optional(v.string()),
        conditions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        decade: v.optional(v.string()),
        finish: v.optional(v.string()),
        handmade: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        item_city: v.optional(v.string()),
        item_country: v.optional(v.string()),
        item_region: v.optional(v.string()),
        item_state: v.optional(v.string()),
        make: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        model: v.optional(v.string()),
        must_not: v.optional(v.string()),
        price_max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        price_min: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        currency: v.optional(v.string()),
        year_max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        year_min: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        accepts_gift_cards: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        preferred_seller: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        shop: v.optional(v.string()),
        shop_id: v.optional(v.string()),
        listing_type: v.optional(v.string()),
        ships_to: v.optional(v.string()),
        exclude_auctions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        accepts_payment_plans: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        watchers_count_min: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        not_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        local_pickup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '24',
            ),
            v.metadata({ default: 24 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
  getListingsFacetsSellerLocation: oc.route({
    method: 'GET',
    path: '/listings/facets/seller_location',
    tags: ['listings'],
    summary: 'Individual facets',
    description: 'Individual facets',
  }),
  getListingsIdNegotiation: oc
    .route({
      method: 'GET',
      path: '/listings/{id}/negotiation',
      tags: ['listings'],
      summary: 'Returns the latest negotiation for the requesting user given a listing id',
      description: 'Returns the latest negotiation for the requesting user given a listing id',
    })
    .input(v.object({ id: v.string() })),
  postListingsIdOffer: oc
    .route({
      method: 'POST',
      path: '/listings/{id}/offer',
      tags: ['listings'],
      summary: 'Make an offer to the seller of a listing',
      description: 'Make an offer to the seller of a listing',
      successStatus: 201,
    })
    .input(
      v.object({
        id: v.string(),
        message: v.optional(
          v.pipe(v.string(), v.description('Message to include with counter offer')),
        ),
        price: v.pipe(v.string(), v.description('Offer price')),
        shipping_price: v.optional(
          v.pipe(v.string(), v.description('Shipping price (sellers only)')),
        ),
      }),
    ),
  getListingsListingIdBump: oc
    .route({
      method: 'GET',
      path: '/listings/{listing_id}/bump',
      tags: ['listings'],
      summary: 'View available bump tiers and stats for a listing',
      description: 'View available bump tiers and stats for a listing',
    })
    .input(v.object({ listing_id: v.string() })),
  postListingsListingIdBumpBudgetType: oc
    .route({
      method: 'POST',
      path: '/listings/{listing_id}/bump/{budget_type}',
      tags: ['listings'],
      summary: 'Bump a listing',
      description: 'Bump a listing',
      successStatus: 201,
    })
    .input(v.object({ listing_id: v.string(), budget_type: v.string() })),
  postListingsListingIdConversations: oc
    .route({
      method: 'POST',
      path: '/listings/{listing_id}/conversations',
      tags: ['listings'],
      summary: 'Start a conversation with a seller',
      description: 'Start a conversation with a seller',
      successStatus: 201,
    })
    .input(v.object({ listing_id: v.string(), body: v.string() })),
  getListingsListingIdImages: oc
    .route({
      method: 'GET',
      path: '/listings/{listing_id}/images',
      tags: ['listings'],
      summary: 'View the images associated with a particular listing',
      description: 'View the images associated with a particular listing',
    })
    .input(v.object({ listing_id: v.string() })),
  deleteListingsListingIdImagesImageId: oc
    .route({
      method: 'DELETE',
      path: '/listings/{listing_id}/images/{image_id}',
      tags: ['listings'],
      summary: 'Delete an image from a listing',
      description: 'Delete an image from a listing',
      successStatus: 204,
    })
    .input(v.object({ listing_id: v.string(), image_id: v.string() })),
  getListingsListingIdSales: oc
    .route({
      method: 'GET',
      path: '/listings/{listing_id}/sales',
      tags: ['listings'],
      summary: 'See all sales that include a listing.',
      description: 'See all sales that include a listing.',
    })
    .input(v.object({ listing_id: v.string() })),
  getListingsSlug: oc
    .route({
      method: 'GET',
      path: '/listings/{slug}',
      tags: ['listings'],
      summary: 'Listing details',
      description: 'Listing details',
    })
    .input(v.object({ slug: v.string() })),
  putListingsSlug: oc
    .route({
      method: 'PUT',
      path: '/listings/{slug}',
      tags: ['listings'],
      summary: 'Update a listing',
      description: 'Update a listing',
    })
    .input(
      v.object({
        slug: v.string(),
        categories: v.optional(
          v.array(
            v.partial(
              v.object({
                uuid: v.pipe(v.string(), v.description('UUID of the category for this listing.')),
              }),
            ),
          ),
        ),
        condition: v.optional(
          v.pipe(
            v.object({
              uuid: v.pipe(
                v.picklist([
                  'fbf35668-96a0-4baa-bcde-ab18d6b1b329',
                  '6a9dfcad-600b-46c8-9e08-ce6e5057921e',
                  '98777886-76d0-44c8-865e-bb40e669e934',
                  'f7a3f48c-972a-44c6-b01a-0cd27488d3f6',
                  'ae4d9114-1bd7-4ec5-a4ba-6653af5ac84d',
                  'df268ad1-c462-4ba6-b6db-e007e23922ea',
                  'ac5b9c1e-dc78-466d-b0b3-7cf712967a48',
                  '6db7df88-293b-4017-a1c1-cdb5e599fa1a',
                  '9225283f-60c2-4413-ad18-1f5eba7a856f',
                  '7c3f45de-2ae0-4c81-8400-fdb6b1d74890',
                ]),
                v.description('Condition UUID'),
              ),
            }),
            v.description('Condition'),
          ),
        ),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description('Product description. Please keep formatting to a minimum.'),
          ),
        ),
        exclusive_channel: v.optional(
          v.pipe(
            v.picklist(['seller_site', 'reverb', 'none']),
            v.description(
              "Currently for users of seller sites only, this allows you to have a listing available only to your seller site by setting this to 'seller_site'",
            ),
          ),
        ),
        finish: v.optional(v.pipe(v.string(), v.description("Finish, e.g. 'Sunburst'"))),
        has_inventory: v.optional(
          v.pipe(v.boolean(), v.description('Set true if selling more than one')),
        ),
        inventory: v.optional(
          v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description(
              'Number of items available for sale. Reverb will increment and decrement automatically.',
            ),
          ),
        ),
        location: v.optional(
          v.partial(
            v.object({
              country_code: v.pipe(v.string(), v.description('Ex: US')),
              locality: v.pipe(v.string(), v.description('Ex: Chicago')),
              region: v.pipe(v.string(), v.description('Ex: IL')),
            }),
          ),
        ),
        make: v.optional(v.pipe(v.string(), v.description('ex: Fender, Gibson'))),
        model: v.optional(v.pipe(v.string(), v.description('ex: Stratocaster, SG'))),
        multi_item: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Specifies if the listing is a bundle of multiple individual items'),
          ),
        ),
        offers_enabled: v.optional(
          v.pipe(
            v.boolean(),
            v.description('Whether the listing accepts negotiated offers (default: true)'),
          ),
        ),
        origin_country_code: v.optional(
          v.pipe(v.string(), v.description('Country of origin/manufacture, ISO code (e.g: US)')),
        ),
        photos: v.optional(
          v.pipe(
            v.array(v.string()),
            v.description("An array of image URLs. Ex: ['http://my.site.com/image.jpg']"),
          ),
        ),
        preorder_info: v.optional(
          v.pipe(
            v.object({
              lead_time: v.optional(
                v.pipe(
                  v.pipe(v.number(), v.integer()),
                  v.description(
                    'The amount of time before the item will be ready to ship. When lead_time is submitted it is converted into days and added to the current date to produce `estimated_ship_date` in the response body of the request.',
                  ),
                ),
              ),
              lead_time_unit: v.pipe(
                v.picklist(['days', 'weeks']),
                v.description('The unit of time which lead_time is measured in'),
              ),
              ship_date: v.optional(
                v.pipe(
                  v.string(),
                  v.description(
                    'The date the item will be available to ship. In the response body of the request, `estimated_ship_date`, will be the same as ship_date. Date must be ISO8601 format - e.g: 2015-04-09T10:52:23-00:00.',
                  ),
                ),
              ),
            }),
            v.description(
              'Create or update a preorder listing. Requires opt-in. Please contact sales@reverb.com if you would like to activate this feature.',
            ),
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
        prop_65_warning: v.optional(
          v.pipe(
            v.string(),
            v.description(
              "If your listing contains chemicals that are required to be reported under California Prop 65, please provide your warning statement. We will add the required 'Warning' label and link to California's information page, so you only need to provide the body of the warning. For more information, see https://www.p65warnings.ca.gov/new-proposition-65-warnings",
            ),
          ),
        ),
        publish: v.optional(v.pipe(v.boolean(), v.description('Publish your listing if draft'))),
        seller: v.optional(v.partial(v.object({ paypal_email: v.string() }))),
        seller_cost: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Cost of goods in your currency as a POSIX-compliant decimal number (internal use only, not shown to buyers)',
            ),
          ),
        ),
        shipping: v.optional(
          v.partial(
            v.object({
              local: v.pipe(v.boolean(), v.description('True if you offer local pickup')),
              rates: v.pipe(
                v.array(
                  v.partial(
                    v.object({
                      rate: v.object({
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
                      region_code: v.pipe(
                        v.string(),
                        v.description(
                          'Country code or subregion/superregion code. Full list of codes at /api/shipping/regions',
                        ),
                      ),
                    }),
                  ),
                ),
                v.description('List of shipping rates. Set to null to clear rates.'),
              ),
            }),
          ),
        ),
        shipping_profile_id: v.optional(
          v.pipe(v.string(), v.description("id of a shop's shipping profile")),
        ),
        shipping_profile_name: v.optional(
          v.pipe(
            v.string(),
            v.description('DEPRECATED, please use shipping_profile_id. Name of a shipping profile'),
          ),
        ),
        sku: v.optional(v.pipe(v.string(), v.description('Unique identifier for product'))),
        sold_as_is: v.optional(
          v.pipe(v.boolean(), v.description('This item is sold As-Is and cannot be returned')),
        ),
        storage_location: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'Internal note used by sellers to back reference their catalog system when entering a listing',
            ),
          ),
        ),
        tax_exempt: v.optional(
          v.pipe(v.boolean(), v.description('Listing is exempt from taxes / VAT')),
        ),
        title: v.optional(v.pipe(v.string(), v.description('Title of your listing'))),
        upc: v.optional(v.pipe(v.string(), v.description('Valid UPC code'))),
        upc_does_not_apply: v.optional(
          v.pipe(
            v.boolean(),
            v.description(
              'True if a brand new product has no UPC code, ie for a handmade or custom item',
            ),
          ),
        ),
        videos: v.optional(
          v.pipe(
            v.array(v.object({ link: v.pipe(v.string(), v.description('Valid YouTube url')) })),
            v.description('List of YouTube video urls. Note: ONLY ONE ALLOWED'),
          ),
        ),
        year: v.optional(
          v.pipe(v.string(), v.description('Supports many formats. Ex: 1979, mid-70s, late 90s')),
        ),
      }),
    ),
  deleteListingsSlug: oc
    .route({
      method: 'DELETE',
      path: '/listings/{slug}',
      tags: ['listings'],
      summary: 'Delete a draft listing. Cannot be used on non-drafts.',
      description: 'Delete a draft listing. Cannot be used on non-drafts.',
      successStatus: 204,
    })
    .input(v.object({ slug: v.string() })),
  getListingsSlugEdit: oc
    .route({
      method: 'GET',
      path: '/listings/{slug}/edit',
      tags: ['listings'],
      summary: 'Edit listing.',
      description: 'Edit listing.',
    })
    .input(v.object({ slug: v.string() })),
  postListingsSlugFlag: oc
    .route({
      method: 'POST',
      path: '/listings/{slug}/flag',
      tags: ['listings'],
      summary: 'Flag a listing for inappropriate content or fraud',
      description: 'Flag a listing for inappropriate content or fraud',
      successStatus: 201,
    })
    .input(
      v.object({
        slug: v.string(),
        description: v.optional(
          v.pipe(
            v.string(),
            v.description(
              'User input description specifying what is flag-worthy about this listing',
            ),
          ),
        ),
        reason: v.pipe(
          v.string(),
          v.description(
            "Valid reasons: 'Sexuality/nudity', 'Hateful or inappropriate speech', 'Item not as described or potential fraud', 'Trademark infringement', 'Other'",
          ),
        ),
      }),
    ),
  getListingsSlugReviews: oc
    .route({
      method: 'GET',
      path: '/listings/{slug}/reviews',
      tags: ['listings'],
      summary: 'View reviews of a listing',
      description: 'View reviews of a listing',
    })
    .input(v.object({ slug: v.string() })),
  postListingsSlugReviews: oc
    .route({
      method: 'POST',
      path: '/listings/{slug}/reviews',
      tags: ['listings'],
      summary: 'Create a review for a listing',
      description: 'Create a review for a listing',
      successStatus: 201,
    })
    .input(v.object({ slug: v.string() })),
  getListingsSlugSimilarListings: oc
    .route({
      method: 'GET',
      path: '/listings/{slug}/similar_listings',
      tags: ['listings'],
      summary: 'Listing details',
      description: 'Listing details',
    })
    .input(v.object({ slug: v.string() })),
  getMyAccount: oc.route({
    method: 'GET',
    path: '/my/account',
    tags: ['my'],
    summary: 'Get account details',
    description: 'Get account details',
  }),
  putMyAccount: oc
    .route({
      method: 'PUT',
      path: '/my/account',
      tags: ['my'],
      summary: 'Update account details',
      description: 'Update account details',
    })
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
    ),
  getMyAddresses: oc.route({
    method: 'GET',
    path: '/my/addresses',
    tags: ['my'],
    summary: 'See all addresses in your address book',
    description: 'See all addresses in your address book',
  }),
  postMyAddresses: oc.route({
    method: 'POST',
    path: '/my/addresses',
    tags: ['my'],
    summary: 'Create a new address in your address book',
    description: 'Create a new address in your address book',
    successStatus: 201,
  }),
  putMyAddressesAddressId: oc
    .route({
      method: 'PUT',
      path: '/my/addresses/{address_id}',
      tags: ['my'],
      summary: 'Update an existing address in your address book',
      description: 'Update an existing address in your address book',
    })
    .input(v.object({ address_id: v.string() })),
  deleteMyAddressesAddressId: oc
    .route({
      method: 'DELETE',
      path: '/my/addresses/{address_id}',
      tags: ['my'],
      summary: 'Delete an existing address in your address book',
      description: 'Delete an existing address in your address book',
      successStatus: 204,
    })
    .input(v.object({ address_id: v.string() })),
  getMyConversations: oc
    .route({
      method: 'GET',
      path: '/my/conversations',
      tags: ['my'],
      summary: 'Get a list of your conversations',
      description: 'Get a list of your conversations',
    })
    .input(
      v.object({
        search: v.optional(v.string()),
        unread_only: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '24',
            ),
            v.metadata({ default: 24 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
  postMyConversations: oc
    .route({
      method: 'POST',
      path: '/my/conversations',
      tags: ['my'],
      summary: 'Start a conversation',
      description: 'Start a conversation',
      successStatus: 201,
    })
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
    ),
  postMyConversationsConversationIdMessages: oc
    .route({
      method: 'POST',
      path: '/my/conversations/{conversation_id}/messages',
      tags: ['my'],
      summary: 'Send a message',
      description: 'Send a message',
      successStatus: 201,
    })
    .input(v.object({ conversation_id: v.string(), body: v.string() })),
  getMyConversationsId: oc
    .route({
      method: 'GET',
      path: '/my/conversations/{id}',
      tags: ['my'],
      summary:
        'Display conversation details with messages in natural time order (oldest to newest)',
      description:
        'Display conversation details with messages in natural time order (oldest to newest)',
    })
    .input(v.object({ id: v.string() })),
  putMyConversationsId: oc
    .route({
      method: 'PUT',
      path: '/my/conversations/{id}',
      tags: ['my'],
      summary: 'Mark a conversation read/unread',
      description: 'Mark a conversation read/unread',
    })
    .input(
      v.object({
        id: v.string(),
        read: v.optional(
          v.pipe(v.boolean(), v.description('Should the conversation be marked as read')),
        ),
      }),
    ),
  getMyCounts: oc.route({
    method: 'GET',
    path: '/my/counts',
    tags: ['my'],
    summary: 'Get your actionable status counts',
    description: 'Get your actionable status counts',
  }),
  postMyCuratedSetProductProductId: oc
    .route({
      method: 'POST',
      path: '/my/curated_set/product/{product_id}',
      tags: ['my'],
      successStatus: 201,
    })
    .input(v.object({ product_id: v.string() })),
  deleteMyCuratedSetProductProductId: oc
    .route({
      method: 'DELETE',
      path: '/my/curated_set/product/{product_id}',
      tags: ['my'],
      successStatus: 204,
    })
    .input(v.object({ product_id: v.string() })),
  getMyFeed: oc.route({
    method: 'GET',
    path: '/my/feed',
    tags: ['my'],
    summary: 'Get listings from your feed',
    description: 'Get listings from your feed',
  }),
  getMyFeedCustomize: oc.route({
    method: 'GET',
    path: '/my/feed/customize',
    tags: ['my'],
    summary: 'get your feed customization options',
    description: 'get your feed customization options',
  }),
  getMyFeedGrid: oc.route({
    method: 'GET',
    path: '/my/feed/grid',
    tags: ['my'],
    summary: 'get your feed',
    description: 'get your feed',
  }),
  getMyFeedbackReceived: oc.route({
    method: 'GET',
    path: '/my/feedback/received',
    tags: ['my'],
    summary: 'List of received feedback',
    description: 'List of received feedback',
  }),
  getMyFeedbackSent: oc.route({
    method: 'GET',
    path: '/my/feedback/sent',
    tags: ['my'],
    summary: 'List of sent feedback',
    description: 'List of sent feedback',
  }),
  getMyFollows: oc.route({
    method: 'GET',
    path: '/my/follows',
    tags: ['my'],
    summary: 'See what the user is following',
    description: 'See what the user is following',
  }),
  getMyFollowsArticles: oc.route({
    method: 'GET',
    path: '/my/follows/articles',
    tags: ['my'],
    summary: "Returns a user's ArticleCategoryFollows",
    description: "Returns a user's ArticleCategoryFollows",
  }),
  postMyFollowsArticles: oc
    .route({
      method: 'POST',
      path: '/my/follows/articles',
      tags: ['my'],
      summary: "Set a user's ArticleCategoryFollows",
      description: "Set a user's ArticleCategoryFollows",
      successStatus: 201,
    })
    .input(v.object({ category_uuids: v.string() })),
  getMyFollowsBrandsSlug: oc
    .route({
      method: 'GET',
      path: '/my/follows/brands/{slug}',
      tags: ['my'],
      summary: 'Follow status for a brand',
      description: 'Follow status for a brand',
    })
    .input(v.object({ slug: v.string() })),
  postMyFollowsBrandsSlug: oc
    .route({
      method: 'POST',
      path: '/my/follows/brands/{slug}',
      tags: ['my'],
      summary: 'Follow a brand',
      description: 'Follow a brand',
      successStatus: 201,
    })
    .input(v.object({ slug: v.string() })),
  deleteMyFollowsBrandsSlug: oc
    .route({
      method: 'DELETE',
      path: '/my/follows/brands/{slug}',
      tags: ['my'],
      summary: 'Unfollow a brand',
      description: 'Unfollow a brand',
      successStatus: 204,
    })
    .input(v.object({ slug: v.string() })),
  getMyFollowsCategoriesCategorySubcategory: oc
    .route({
      method: 'GET',
      path: '/my/follows/categories/{category}/{subcategory}',
      tags: ['my'],
      summary: 'Follow status for a subcategory',
      description: 'Follow status for a subcategory',
    })
    .input(v.object({ category: v.string(), subcategory: v.string() })),
  postMyFollowsCategoriesCategorySubcategory: oc
    .route({
      method: 'POST',
      path: '/my/follows/categories/{category}/{subcategory}',
      tags: ['my'],
      summary: 'Follow a subcategory',
      description: 'Follow a subcategory',
      successStatus: 201,
    })
    .input(v.object({ category: v.string(), subcategory: v.string() })),
  deleteMyFollowsCategoriesCategorySubcategory: oc
    .route({
      method: 'DELETE',
      path: '/my/follows/categories/{category}/{subcategory}',
      tags: ['my'],
      summary: 'Unfollow a subcategory',
      description: 'Unfollow a subcategory',
      successStatus: 204,
    })
    .input(v.object({ category: v.string(), subcategory: v.string() })),
  getMyFollowsCategoriesIdentifier: oc
    .route({
      method: 'GET',
      path: '/my/follows/categories/{identifier}',
      tags: ['my'],
      summary: 'Follow status for a category',
      description: 'Follow status for a category',
    })
    .input(v.object({ identifier: v.string() })),
  postMyFollowsCategoriesIdentifier: oc
    .route({
      method: 'POST',
      path: '/my/follows/categories/{identifier}',
      tags: ['my'],
      summary: 'Follow a category',
      description: 'Follow a category',
      successStatus: 201,
    })
    .input(v.object({ identifier: v.string() })),
  deleteMyFollowsCategoriesIdentifier: oc
    .route({
      method: 'DELETE',
      path: '/my/follows/categories/{identifier}',
      tags: ['my'],
      summary: 'Unfollow a category',
      description: 'Unfollow a category',
      successStatus: 204,
    })
    .input(v.object({ identifier: v.string() })),
  postMyFollowsCategoriesUuid: oc
    .route({
      method: 'POST',
      path: '/my/follows/categories/{uuid}',
      tags: ['my'],
      summary: 'Follow a category',
      description: 'Follow a category',
      successStatus: 201,
    })
    .input(v.object({ uuid: v.string() })),
  getMyFollowsCollectionsSlug: oc
    .route({
      method: 'GET',
      path: '/my/follows/collections/{slug}',
      tags: ['my'],
      summary: 'Follow status for a collection',
      description: 'Follow status for a collection',
    })
    .input(v.object({ slug: v.string() })),
  postMyFollowsCollectionsSlug: oc
    .route({
      method: 'POST',
      path: '/my/follows/collections/{slug}',
      tags: ['my'],
      summary: 'Follow a collection',
      description: 'Follow a collection',
      successStatus: 201,
    })
    .input(v.object({ slug: v.string() })),
  deleteMyFollowsCollectionsSlug: oc
    .route({
      method: 'DELETE',
      path: '/my/follows/collections/{slug}',
      tags: ['my'],
      summary: 'Unfollow a collection',
      description: 'Unfollow a collection',
      successStatus: 204,
    })
    .input(v.object({ slug: v.string() })),
  getMyFollowsHandpickedSlug: oc
    .route({
      method: 'GET',
      path: '/my/follows/handpicked/{slug}',
      tags: ['my'],
      summary: 'Follow status for a handpicked collection',
      description: 'Follow status for a handpicked collection',
    })
    .input(v.object({ slug: v.string() })),
  postMyFollowsHandpickedSlug: oc
    .route({
      method: 'POST',
      path: '/my/follows/handpicked/{slug}',
      tags: ['my'],
      summary: 'Follow a handpicked collection',
      description: 'Follow a handpicked collection',
      successStatus: 201,
    })
    .input(v.object({ slug: v.string() })),
  deleteMyFollowsHandpickedSlug: oc
    .route({
      method: 'DELETE',
      path: '/my/follows/handpicked/{slug}',
      tags: ['my'],
      summary: 'Unfollow a handpicked collection',
      description: 'Unfollow a handpicked collection',
      successStatus: 204,
    })
    .input(v.object({ slug: v.string() })),
  getMyFollowsSearch: oc.route({
    method: 'GET',
    path: '/my/follows/search',
    tags: ['my'],
    summary: 'Follow status for a search',
    description: 'Follow status for a search',
  }),
  postMyFollowsSearch: oc
    .route({
      method: 'POST',
      path: '/my/follows/search',
      tags: ['my'],
      summary: 'Follow a search',
      description: 'Follow a search',
      successStatus: 201,
    })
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
    ),
  getMyFollowsShopsSlug: oc
    .route({
      method: 'GET',
      path: '/my/follows/shops/{slug}',
      tags: ['my'],
      summary: 'Follow status for a shop',
      description: 'Follow status for a shop',
    })
    .input(v.object({ slug: v.string() })),
  postMyFollowsShopsSlug: oc
    .route({
      method: 'POST',
      path: '/my/follows/shops/{slug}',
      tags: ['my'],
      summary: 'Follow a shop',
      description: 'Follow a shop',
      successStatus: 201,
    })
    .input(v.object({ slug: v.string() })),
  deleteMyFollowsShopsSlug: oc
    .route({
      method: 'DELETE',
      path: '/my/follows/shops/{slug}',
      tags: ['my'],
      summary: 'Unfollow a shop',
      description: 'Unfollow a shop',
      successStatus: 204,
    })
    .input(v.object({ slug: v.string() })),
  deleteMyFollowsFollowId: oc
    .route({
      method: 'DELETE',
      path: '/my/follows/{follow_id}',
      tags: ['my'],
      summary: 'Delete a follow',
      description: 'Delete a follow',
      successStatus: 204,
    })
    .input(v.object({ follow_id: v.string() })),
  postMyFollowsFollowIdAlert: oc
    .route({
      method: 'POST',
      path: '/my/follows/{follow_id}/alert',
      tags: ['my'],
      successStatus: 201,
    })
    .input(v.object({ follow_id: v.string() })),
  deleteMyFollowsFollowIdAlert: oc
    .route({
      method: 'DELETE',
      path: '/my/follows/{follow_id}/alert',
      tags: ['my'],
      successStatus: 204,
    })
    .input(v.object({ follow_id: v.string() })),
  getMyListings: oc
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
      v.object({
        query: v.optional(v.string()),
        auction_price_max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        category: v.optional(v.string()),
        product_type: v.optional(v.string()),
        conditions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        decade: v.optional(v.string()),
        finish: v.optional(v.string()),
        handmade: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        item_city: v.optional(v.string()),
        item_country: v.optional(v.string()),
        item_region: v.optional(v.string()),
        item_state: v.optional(v.string()),
        make: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        model: v.optional(v.string()),
        must_not: v.optional(v.string()),
        price_max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        price_min: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        currency: v.optional(v.string()),
        year_max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        year_min: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        accepts_gift_cards: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        preferred_seller: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        shop: v.optional(v.string()),
        shop_id: v.optional(v.string()),
        listing_type: v.optional(v.string()),
        ships_to: v.optional(v.string()),
        exclude_auctions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        accepts_payment_plans: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        watchers_count_min: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        not_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        local_pickup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        state: v.optional(v.optional(v.string(), 'live')),
        sku: v.optional(v.string()),
      }),
    ),
  getMyListingsDrafts: oc
    .route({
      method: 'GET',
      path: '/my/listings/drafts',
      tags: ['my'],
      summary: 'Retrieve a list your draft listings',
      description: 'Retrieve a list your draft listings',
    })
    .input(
      v.object({
        query: v.optional(v.string()),
        auction_price_max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        category: v.optional(v.string()),
        product_type: v.optional(v.string()),
        conditions: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        decade: v.optional(v.string()),
        finish: v.optional(v.string()),
        handmade: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        item_city: v.optional(v.string()),
        item_country: v.optional(v.string()),
        item_region: v.optional(v.string()),
        item_state: v.optional(v.string()),
        make: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        model: v.optional(v.string()),
        must_not: v.optional(v.string()),
        price_max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        price_min: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
        ),
        currency: v.optional(v.string()),
        year_max: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        year_min: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        accepts_gift_cards: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        preferred_seller: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        shop: v.optional(v.string()),
        shop_id: v.optional(v.string()),
        listing_type: v.optional(v.string()),
        ships_to: v.optional(v.string()),
        exclude_auctions: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        accepts_payment_plans: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        watchers_count_min: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        not_ids: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => {
              if (typeof input !== 'string') return input
              const text = input
              return text === '' ? [] : text.split(',')
            }),
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(v.string()),
          ),
        ),
        local_pickup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  getMyListingsNegotiations: oc
    .route({
      method: 'GET',
      path: '/my/listings/negotiations',
      tags: ['my'],
      summary: 'Get a list of active negotiations as a seller',
      description: 'Get a list of active negotiations as a seller',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '24',
            ),
            v.metadata({ default: 24 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
  putMyListingsSlugStateEnd: oc
    .route({
      method: 'PUT',
      path: '/my/listings/{slug}/state/end',
      tags: ['my'],
      summary: 'End a listing',
      description: 'End a listing',
    })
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
    ),
  getMyLists: oc.route({
    method: 'GET',
    path: '/my/lists',
    tags: ['my'],
    summary: 'Get a list of your lists (wishlist, watch list, etc)',
    description: 'Get a list of your lists (wishlist, watch list, etc)',
  }),
  getMyNegotiationsBuying: oc
    .route({
      method: 'GET',
      path: '/my/negotiations/buying',
      tags: ['my'],
      summary: 'Get a list of active negotiations as a buyer',
      description: 'Get a list of active negotiations as a buyer',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '24',
            ),
            v.metadata({ default: 24 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
      }),
    ),
  getMyNegotiationsId: oc
    .route({
      method: 'GET',
      path: '/my/negotiations/{id}',
      tags: ['my'],
      summary: 'Get offer details',
      description: 'Get offer details',
    })
    .input(v.object({ id: v.string() })),
  postMyNegotiationsIdAccept: oc
    .route({
      method: 'POST',
      path: '/my/negotiations/{id}/accept',
      tags: ['my'],
      summary: 'Accept an offer',
      description: 'Accept an offer',
      successStatus: 201,
    })
    .input(
      v.object({
        id: v.string(),
        message: v.optional(
          v.pipe(v.string(), v.description('Message to include with accepted offer')),
        ),
      }),
    ),
  postMyNegotiationsIdCounter: oc
    .route({
      method: 'POST',
      path: '/my/negotiations/{id}/counter',
      tags: ['my'],
      summary: 'Counter an offer',
      description: 'Counter an offer',
      successStatus: 201,
    })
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
    ),
  postMyNegotiationsIdDecline: oc
    .route({
      method: 'POST',
      path: '/my/negotiations/{id}/decline',
      tags: ['my'],
      summary: 'Decline an offer',
      description: 'Decline an offer',
      successStatus: 201,
    })
    .input(v.object({ id: v.string() })),
  getMyOrdersAwaitingFeedback: oc.route({
    method: 'GET',
    path: '/my/orders/awaiting_feedback',
    tags: ['my'],
    summary: 'List of orders that need feedback',
    description: 'List of orders that need feedback',
  }),
  getMyOrdersBuyingAll: oc.route({
    method: 'GET',
    path: '/my/orders/buying/all',
    tags: ['my'],
    summary: 'Returns all orders, newest first.',
    description: 'Returns all orders, newest first.',
  }),
  getMyOrdersBuyingByUuidUuid: oc
    .route({ method: 'GET', path: '/my/orders/buying/by_uuid/{uuid}', tags: ['my'] })
    .input(v.object({ uuid: v.string() })),
  getMyOrdersBuyingUnpaid: oc.route({
    method: 'GET',
    path: '/my/orders/buying/unpaid',
    tags: ['my'],
    summary: 'Returns unpaid orders, newest first.',
    description: 'Returns unpaid orders, newest first.',
  }),
  getMyOrdersBuyingId: oc
    .route({
      method: 'GET',
      path: '/my/orders/buying/{id}',
      tags: ['my'],
      summary: 'Returns order details for a buyer',
      description: 'Returns order details for a buyer',
    })
    .input(v.object({ id: v.string() })),
  postMyOrdersBuyingIdMarkReceived: oc
    .route({
      method: 'POST',
      path: '/my/orders/buying/{id}/mark_received',
      tags: ['my'],
      summary: 'Marks an order as received by the buyer',
      description: 'Marks an order as received by the buyer',
      successStatus: 201,
    })
    .input(v.object({ id: v.string() })),
  getMyOrdersSellingAll: oc.route({
    method: 'GET',
    path: '/my/orders/selling/all',
    tags: ['my'],
    summary: 'Get all seller orders, newest first.',
    description: 'Get all seller orders, newest first.',
  }),
  getMyOrdersSellingAwaitingShipment: oc.route({
    method: 'GET',
    path: '/my/orders/selling/awaiting_shipment',
    tags: ['my'],
    summary: 'Get unpaid seller orders, newest first.',
    description: 'Get unpaid seller orders, newest first.',
  }),
  getMyOrdersSellingBuyerHistoryBuyerId: oc
    .route({
      method: 'GET',
      path: '/my/orders/selling/buyer_history/{buyer_id}',
      tags: ['my'],
      summary: 'See previous orders from buyer',
      description: 'See previous orders from buyer',
    })
    .input(v.object({ buyer_id: v.string() })),
  getMyOrdersSellingByUuidUuid: oc
    .route({ method: 'GET', path: '/my/orders/selling/by_uuid/{uuid}', tags: ['my'] })
    .input(v.object({ uuid: v.string() })),
  getMyOrdersSellingUnpaid: oc.route({
    method: 'GET',
    path: '/my/orders/selling/unpaid',
    tags: ['my'],
    summary: 'Get unpaid seller orders, newest first.',
    description: 'Get unpaid seller orders, newest first.',
  }),
  getMyOrdersSellingId: oc
    .route({
      method: 'GET',
      path: '/my/orders/selling/{id}',
      tags: ['my'],
      summary: 'Returns order details for a seller',
      description: 'Returns order details for a seller',
    })
    .input(v.object({ id: v.string() })),
  postMyOrdersSellingIdMarkPickedUp: oc
    .route({
      method: 'POST',
      path: '/my/orders/selling/{id}/mark_picked_up',
      tags: ['my'],
      summary: 'Marks an order as picked up',
      description: 'Marks an order as picked up',
      successStatus: 201,
    })
    .input(
      v.object({
        id: v.string(),
        date: v.optional(v.pipe(v.string(), v.description('Date the item was picked up.'))),
      }),
    ),
  postMyOrdersSellingIdShip: oc
    .route({
      method: 'POST',
      path: '/my/orders/selling/{id}/ship',
      tags: ['my'],
      summary: 'Marks an order as shipped',
      description: 'Marks an order as shipped',
      successStatus: 201,
    })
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
    ),
  postMyOrdersSellingOrderIdRefundRequests: oc
    .route({
      method: 'POST',
      path: '/my/orders/selling/{order_id}/refund_requests',
      tags: ['my'],
      summary: 'Initiate a refund for a sold order',
      description: 'Initiate a refund for a sold order',
      successStatus: 201,
    })
    .input(v.object({ order_id: v.string() })),
  getMyPaymentsSelling: oc
    .route({
      method: 'GET',
      path: '/my/payments/selling',
      tags: ['my'],
      summary: 'Get payments',
      description: 'Get payments',
    })
    .input(
      v.object({
        page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '1',
            ),
            v.metadata({ default: 1 }),
          ),
        ),
        per_page: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '24',
            ),
            v.metadata({ default: 24 }),
          ),
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        created_start_date: v.optional(v.string()),
        created_end_date: v.optional(v.string()),
        updated_start_date: v.optional(v.string()),
        updated_end_date: v.optional(v.string()),
        order_id: v.optional(v.string()),
      }),
    ),
  getMyPaymentsSellingId: oc
    .route({
      method: 'GET',
      path: '/my/payments/selling/{id}',
      tags: ['my'],
      summary: 'Get payment',
      description: 'Get payment',
    })
    .input(v.object({ id: v.string() })),
  getMyPayouts: oc.route({
    method: 'GET',
    path: '/my/payouts',
    tags: ['my'],
    summary: 'Get a list of payouts',
    description: 'Get a list of payouts',
  }),
  getMyPayoutsIdLineItems: oc
    .route({
      method: 'GET',
      path: '/my/payouts/{id}/line_items',
      tags: ['my'],
      summary: 'Read the line items of a payout',
      description: 'Read the line items of a payout',
    })
    .input(v.object({ id: v.string() })),
  getMyRefundRequestsSelling: oc.route({
    method: 'GET',
    path: '/my/refund_requests/selling',
    tags: ['my'],
    summary: 'Get a list of refund requests as a seller',
    description: 'Get a list of refund requests as a seller',
  }),
  putMyRefundRequestsSellingId: oc
    .route({
      method: 'PUT',
      path: '/my/refund_requests/selling/{id}',
      tags: ['my'],
      summary: 'Update a refund request for a sold order',
      description: 'Update a refund request for a sold order',
    })
    .input(v.object({ id: v.string() })),
  getMyViewedListings: oc.route({
    method: 'GET',
    path: '/my/viewed_listings',
    tags: ['my'],
    summary: 'Get a list of your recently viewed listings.',
    description: 'Get a list of your recently viewed listings.',
  }),
  getMyWishlist: oc.route({
    method: 'GET',
    path: '/my/wishlist',
    tags: ['my'],
    summary: 'Get a list of wishlisted items',
    description: 'Get a list of wishlisted items',
  }),
  putMyWishlistId: oc
    .route({
      method: 'PUT',
      path: '/my/wishlist/{id}',
      tags: ['my'],
      summary: 'Add a listing to your wishlist',
      description: 'Add a listing to your wishlist',
    })
    .input(v.object({ id: v.string() })),
  deleteMyWishlistId: oc
    .route({
      method: 'DELETE',
      path: '/my/wishlist/{id}',
      tags: ['my'],
      summary: 'Remove a listing from your wishlist',
      description: 'Remove a listing from your wishlist',
      successStatus: 204,
    })
    .input(v.object({ id: v.string() })),
  getOrdersOrderIdFeedbackBuyer: oc
    .route({
      method: 'GET',
      path: '/orders/{order_id}/feedback/buyer',
      tags: ['orders'],
      summary: "Feedback details for an order's buyer",
      description: "Feedback details for an order's buyer",
    })
    .input(v.object({ order_id: v.string() })),
  postOrdersOrderIdFeedbackBuyer: oc
    .route({
      method: 'POST',
      path: '/orders/{order_id}/feedback/buyer',
      tags: ['orders'],
      summary: "Add feedback about an order's buyer",
      description: "Add feedback about an order's buyer",
      successStatus: 201,
    })
    .input(v.object({ order_id: v.string() })),
  getOrdersOrderIdFeedbackSeller: oc
    .route({
      method: 'GET',
      path: '/orders/{order_id}/feedback/seller',
      tags: ['orders'],
      summary: "Feedback details for an order's seller",
      description: "Feedback details for an order's seller",
    })
    .input(v.object({ order_id: v.string() })),
  postOrdersOrderIdFeedbackSeller: oc
    .route({
      method: 'POST',
      path: '/orders/{order_id}/feedback/seller',
      tags: ['orders'],
      summary: "Add feedback about an order's seller",
      description: "Add feedback about an order's seller",
      successStatus: 201,
    })
    .input(v.object({ order_id: v.string() })),
  getPaymentMethods: oc.route({
    method: 'GET',
    path: '/payment_methods',
    tags: ['payment_methods'],
    summary: 'Get list of payment methods',
    description: 'Get list of payment methods',
  }),
  getPriceguideIdTransactionsSummary: oc
    .route({
      method: 'GET',
      path: '/priceguide/{id}/transactions/summary',
      tags: ['priceguide'],
      summary: 'Get a summary of transactions for a given price guide',
      description: 'Get a summary of transactions for a given price guide',
    })
    .input(
      v.object({
        id: v.string(),
        number_of_months: v.optional(
          v.pipe(
            v.optional(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({ type: 'integer' }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
              ),
              '3',
            ),
            v.metadata({ default: 3 }),
          ),
        ),
        condition: v.optional(v.optional(v.string(), 'used')),
      }),
    ),
  getProductsReviewsId: oc
    .route({
      method: 'GET',
      path: '/products/reviews/{id}',
      tags: ['products'],
      summary: 'View a review',
      description: 'View a review',
    })
    .input(v.object({ id: v.string() })),
  putProductsReviewsId: oc
    .route({
      method: 'PUT',
      path: '/products/reviews/{id}',
      tags: ['products'],
      summary: 'Update a review',
      description: 'Update a review',
    })
    .input(
      v.object({
        id: v.string(),
        body: v.optional(v.pipe(v.string(), v.description('Content of the review'))),
        rating: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.description('Rating from 1 to 5')),
        ),
        title: v.optional(v.pipe(v.string(), v.description('Title for the review'))),
      }),
    ),
  getProductsSlugReviews: oc
    .route({
      method: 'GET',
      path: '/products/{slug}/reviews',
      tags: ['products'],
      summary: 'View reviews of a comparison shopping page',
      description: 'View reviews of a comparison shopping page',
    })
    .input(v.object({ slug: v.string() })),
  postProductsSlugReviews: oc
    .route({
      method: 'POST',
      path: '/products/{slug}/reviews',
      tags: ['products'],
      summary: 'Create a review for a product',
      description: 'Create a review for a product',
      successStatus: 201,
    })
    .input(v.object({ slug: v.string() })),
  getSalesReverb: oc.route({
    method: 'GET',
    path: '/sales/reverb',
    tags: ['sales'],
    summary: 'View upcoming and live Reverb official sales.',
    description: 'View upcoming and live Reverb official sales.',
  }),
  getSalesSeller: oc.route({
    method: 'GET',
    path: '/sales/seller',
    tags: ['sales'],
    summary: 'View your created sales.',
    description: 'View your created sales.',
  }),
  postSalesSaleIdListings: oc
    .route({
      method: 'POST',
      path: '/sales/{sale_id}/listings',
      tags: ['sales'],
      summary: 'Add listings to a sale',
      description: 'Add listings to a sale',
      successStatus: 201,
    })
    .input(v.object({ sale_id: v.string() })),
  deleteSalesSaleIdListings: oc
    .route({
      method: 'DELETE',
      path: '/sales/{sale_id}/listings',
      tags: ['sales'],
      summary: 'Remove a listing from a sale',
      description: 'Remove a listing from a sale',
      successStatus: 204,
    })
    .input(v.object({ sale_id: v.string() })),
  getSalesSlug: oc
    .route({ method: 'GET', path: '/sales/{slug}', tags: ['sales'] })
    .input(v.object({ slug: v.string() })),
  getShippingProviders: oc.route({
    method: 'GET',
    path: '/shipping/providers',
    tags: ['shipping'],
    summary: 'List of supported shipping providers',
    description: 'List of supported shipping providers',
  }),
  getShippingRegions: oc.route({ method: 'GET', path: '/shipping/regions', tags: ['shipping'] }),
  getShop: oc.route({
    method: 'GET',
    path: '/shop',
    tags: ['shop'],
    summary: 'Get your own shop details',
    description: 'Get your own shop details',
  }),
  putShop: oc
    .route({
      method: 'PUT',
      path: '/shop',
      tags: ['shop'],
      summary: 'Update your shop profile',
      description: 'Update your shop profile',
    })
    .input(
      v.partial(
        v.object({
          address: v.partial(
            v.object({
              country_code: v.string(),
              extended_address: v.string(),
              locality: v.string(),
              name: v.string(),
              phone: v.string(),
              postal_code: v.string(),
              region: v.string(),
              street_address: v.string(),
            }),
          ),
          currency: v.picklist(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN']),
          description: v.string(),
          legal_country_code: v.picklist([
            'AD',
            'AE',
            'AF',
            'AG',
            'AI',
            'AL',
            'AM',
            'AO',
            'AR',
            'AS',
            'AT',
            'AU',
            'AW',
            'AX',
            'AZ',
            'BA',
            'BB',
            'BD',
            'BE',
            'BF',
            'BG',
            'BH',
            'BI',
            'BJ',
            'BL',
            'BM',
            'BN',
            'BO',
            'BQ',
            'BR',
            'BS',
            'BT',
            'BV',
            'BW',
            'BY',
            'BZ',
            'CA',
            'CC',
            'CD',
            'CF',
            'CG',
            'CH',
            'CI',
            'CK',
            'CL',
            'CM',
            'CN',
            'CO',
            'CR',
            'CV',
            'CW',
            'CX',
            'CY',
            'CZ',
            'DE',
            'DJ',
            'DK',
            'DM',
            'DO',
            'DZ',
            'EC',
            'EE',
            'EG',
            'EH',
            'ER',
            'ES',
            'ET',
            'FI',
            'FJ',
            'FK',
            'FM',
            'FO',
            'FR',
            'GA',
            'GB',
            'GD',
            'GE',
            'GF',
            'GG',
            'GH',
            'GI',
            'GL',
            'GM',
            'GN',
            'GP',
            'GQ',
            'GR',
            'GS',
            'GT',
            'GU',
            'GW',
            'GY',
            'HK',
            'HM',
            'HN',
            'HR',
            'HT',
            'HU',
            'ID',
            'IE',
            'IL',
            'IM',
            'IN',
            'IO',
            'IQ',
            'IS',
            'IT',
            'JE',
            'JM',
            'JO',
            'JP',
            'KE',
            'KG',
            'KH',
            'KI',
            'KM',
            'KN',
            'KR',
            'KW',
            'KY',
            'KZ',
            'LA',
            'LB',
            'LC',
            'LI',
            'LK',
            'LR',
            'LS',
            'LT',
            'LU',
            'LV',
            'LY',
            'MA',
            'MC',
            'MD',
            'ME',
            'MF',
            'MG',
            'MH',
            'MK',
            'ML',
            'MM',
            'MN',
            'MO',
            'MP',
            'MQ',
            'MR',
            'MS',
            'MT',
            'MU',
            'MV',
            'MW',
            'MX',
            'MY',
            'MZ',
            'NA',
            'NC',
            'NE',
            'NF',
            'NG',
            'NI',
            'NL',
            'NO',
            'NP',
            'NR',
            'NU',
            'NZ',
            'OM',
            'PA',
            'PE',
            'PF',
            'PG',
            'PH',
            'PK',
            'PL',
            'PM',
            'PN',
            'PS',
            'PT',
            'PW',
            'PY',
            'QA',
            'RE',
            'RO',
            'RS',
            'RU',
            'RW',
            'SA',
            'SB',
            'SC',
            'SE',
            'SG',
            'SH',
            'SI',
            'SJ',
            'SK',
            'SL',
            'SM',
            'SN',
            'SO',
            'SR',
            'SS',
            'ST',
            'SV',
            'SX',
            'SZ',
            'TC',
            'TD',
            'TF',
            'TG',
            'TH',
            'TJ',
            'TK',
            'TL',
            'TM',
            'TN',
            'TO',
            'TR',
            'TT',
            'TV',
            'TW',
            'TZ',
            'UA',
            'UG',
            'UM',
            'US',
            'UY',
            'UZ',
            'VA',
            'VC',
            'VE',
            'VG',
            'VI',
            'VN',
            'VU',
            'WF',
            'WS',
            'YE',
            'YT',
            'ZA',
            'ZM',
            'ZW',
          ]),
          legal_country_code_confirmed: v.literal(true),
          name: v.string(),
          payment_policy: v.string(),
          return_policy: v.string(),
          shipping_policy: v.string(),
          shop_type: v.picklist(['individual', 'business']),
          website: v.string(),
        }),
      ),
    ),
  getShopListingConditions: oc.route({
    method: 'GET',
    path: '/shop/listing_conditions',
    tags: ['shop'],
    summary: 'List of supported product conditions',
    description: 'List of supported product conditions',
  }),
  getShopPaymentMethods: oc.route({
    method: 'GET',
    path: '/shop/payment_methods',
    tags: ['shop'],
    summary: 'Get accepted payment methods',
    description: 'Get accepted payment methods',
  }),
  getShopVacation: oc.route({
    method: 'GET',
    path: '/shop/vacation',
    tags: ['shop'],
    summary: 'Returns shop vacation status',
    description: 'Returns shop vacation status',
  }),
  postShopVacation: oc.route({
    method: 'POST',
    path: '/shop/vacation',
    tags: ['shop'],
    summary:
      'Enable vacation mode. All listings will be unavailable until vacation mode is turned off.',
    description:
      'Enable vacation mode. All listings will be unavailable until vacation mode is turned off.',
    successStatus: 201,
  }),
  deleteShopVacation: oc.route({
    method: 'DELETE',
    path: '/shop/vacation',
    tags: ['shop'],
    summary: 'Disable vacation mode. All listings will be re-enabled.',
    description: 'Disable vacation mode. All listings will be re-enabled.',
    successStatus: 204,
  }),
  getShopsIdStorefronts: oc
    .route({
      method: 'GET',
      path: '/shops/{id}/storefronts',
      tags: ['shops'],
      summary: 'Get storefront details on a shop.',
      description: 'Get storefront details on a shop.',
    })
    .input(v.object({ id: v.string() })),
  getShopsShopIdShippingProfiles: oc
    .route({
      method: 'GET',
      path: '/shops/{shop_id}/shipping_profiles',
      tags: ['shops'],
      summary: 'List of shipping profiles for your shop',
      description: 'List of shipping profiles for your shop',
    })
    .input(v.object({ shop_id: v.string() })),
  getShopsSlug: oc
    .route({
      method: 'GET',
      path: '/shops/{slug}',
      tags: ['shops'],
      summary: 'Get details on a shop.',
      description: 'Get details on a shop.',
    })
    .input(
      v.object({
        slug: v.string(),
        include_listing_count: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
    ),
  getShopsSlugFeedback: oc
    .route({
      method: 'GET',
      path: '/shops/{slug}/feedback',
      tags: ['shops'],
      summary: "Get seller's feedback",
      description: "Get seller's feedback",
    })
    .input(v.object({ slug: v.string() })),
  getShopsSlugFeedbackBuyer: oc
    .route({
      method: 'GET',
      path: '/shops/{slug}/feedback/buyer',
      tags: ['shops'],
      summary: "Get seller's feedback as a buyer",
      description: "Get seller's feedback as a buyer",
    })
    .input(v.object({ slug: v.string() })),
  getShopsSlugFeedbackSeller: oc
    .route({
      method: 'GET',
      path: '/shops/{slug}/feedback/seller',
      tags: ['shops'],
      summary: "Get seller's feedback as a seller",
      description: "Get seller's feedback as a seller",
    })
    .input(v.object({ slug: v.string() })),
  getWants: oc.route({
    method: 'GET',
    path: '/wants',
    tags: ['wants'],
    summary: 'A list of wanted items by the user',
    description: 'A list of wanted items by the user',
  }),
  putWantsId: oc
    .route({
      method: 'PUT',
      path: '/wants/{id}',
      tags: ['wants'],
      summary: 'Mark an item wanted. Returns 200 on success or 422 on failure.',
      description: 'Mark an item wanted. Returns 200 on success or 422 on failure.',
    })
    .input(v.object({ id: v.string() })),
  deleteWantsId: oc
    .route({
      method: 'DELETE',
      path: '/wants/{id}',
      tags: ['wants'],
      summary: 'Unmark an item wanted.',
      description: 'Unmark an item wanted.',
      successStatus: 204,
    })
    .input(v.object({ id: v.string() })),
  getWebhooksRegistrations: oc.route({
    method: 'GET',
    path: '/webhooks/registrations',
    tags: ['webhooks'],
    summary: 'Get webhook registrations',
    description: 'Get webhook registrations',
  }),
  postWebhooksRegistrations: oc
    .route({
      method: 'POST',
      path: '/webhooks/registrations',
      tags: ['webhooks'],
      summary: 'Register a webhook',
      description: 'Register a webhook',
      successStatus: 201,
    })
    .input(
      v.object({
        topic: v.pipe(
          v.picklist([
            'listings/update',
            'listings/publish',
            'listings/bumps-ran-out',
            'orders/create',
            'orders/update',
            'payments/create',
            'payments/update',
            'app/uninstalled',
          ]),
          v.description(
            'Valid values: listings/update, listings/publish, listings/bumps-ran-out, orders/create, orders/update, payments/create, payments/update, app/uninstalled',
          ),
        ),
        url: v.string(),
      }),
    ),
  getWebhooksRegistrationsId: oc
    .route({
      method: 'GET',
      path: '/webhooks/registrations/{id}',
      tags: ['webhooks'],
      summary: 'Get details of a webhook registration',
      description: 'Get details of a webhook registration',
    })
    .input(v.object({ id: v.string() })),
  deleteWebhooksRegistrationsId: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/registrations/{id}',
      tags: ['webhooks'],
      summary: 'Remove a webhook',
      description: 'Remove a webhook',
      successStatus: 204,
    })
    .input(v.object({ id: v.string() })),
}
