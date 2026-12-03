import { oc } from '@orpc/contract'
import { type } from 'arktype'

export const contract = {
  getArticles: oc.route({ method: 'GET', path: '/articles', tags: ['articles'] }).input(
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
      'query?': type('string'),
      'exclude_featured?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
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
    .input(type({ product_type: type('string'), category: type('string') })),
  getCategoriesUuid: oc
    .route({
      method: 'GET',
      path: '/categories/{uuid}',
      tags: ['categories'],
      summary: 'Get category details',
      description: 'Get category details',
    })
    .input(type({ uuid: type('string') })),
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
    .input(type({ 'id?': type('string'), 'slug?': type('string') })),
  getComparisonShoppingPagesId: oc
    .route({
      method: 'GET',
      path: '/comparison_shopping_pages/{id}',
      tags: ['comparison_shopping_pages'],
    })
    .input(type({ id: type('string') })),
  getComparisonShoppingPagesIdListings: oc
    .route({
      method: 'GET',
      path: '/comparison_shopping_pages/{id}/listings',
      tags: ['comparison_shopping_pages'],
      summary: 'Return new or used listings for a comparison shopping page',
      description: 'Return new or used listings for a comparison shopping page',
    })
    .input(
      type({
        id: type('string'),
        condition: type('string'),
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
    ),
  getComparisonShoppingPagesIdReviews: oc
    .route({
      method: 'GET',
      path: '/comparison_shopping_pages/{id}/reviews',
      tags: ['comparison_shopping_pages'],
      summary: 'View reviews of a comparison shopping page',
      description: 'View reviews of a comparison shopping page',
    })
    .input(type({ id: type('string') })),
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
      type({
        conversation_id: type('string'),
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
      type({
        id: type('string'),
        'message?': type('string').describe('Message to include with counter offer'),
        price: type('string').describe('Offer price'),
        'shipping_price?': type('string').describe('Shipping price (sellers only)'),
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
    .input(type({ 'id?': type('string'), 'slug?': type('string') })),
  getCspsId: oc
    .route({ method: 'GET', path: '/csps/{id}', tags: ['csps'] })
    .input(type({ id: type('string') })),
  getCuratedSetsSlug: oc
    .route({ method: 'GET', path: '/curated_sets/{slug}', tags: ['curated_sets'] })
    .input(type({ slug: type('string') })),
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
    .input(type({ feedback_id: type('string') })),
  getHandpickedSlug: oc
    .route({
      method: 'GET',
      path: '/handpicked/{slug}',
      tags: ['handpicked'],
      summary: 'Get results from a handpicked collection',
      description: 'Get results from a handpicked collection',
    })
    .input(
      type({
        slug: type('string'),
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
        'accepts_gift_cards?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
        'accepts_gift_cards?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      type({
        'categories?': type(
          type({ 'uuid?': type('string').describe('UUID of the category for this listing.') }),
        ).array(),
        'condition?': type({
          uuid: type(
            "'fbf35668-96a0-4baa-bcde-ab18d6b1b329' | '6a9dfcad-600b-46c8-9e08-ce6e5057921e' | '98777886-76d0-44c8-865e-bb40e669e934' | 'f7a3f48c-972a-44c6-b01a-0cd27488d3f6' | 'ae4d9114-1bd7-4ec5-a4ba-6653af5ac84d' | 'df268ad1-c462-4ba6-b6db-e007e23922ea' | 'ac5b9c1e-dc78-466d-b0b3-7cf712967a48' | '6db7df88-293b-4017-a1c1-cdb5e599fa1a' | '9225283f-60c2-4413-ad18-1f5eba7a856f' | '7c3f45de-2ae0-4c81-8400-fdb6b1d74890'",
          ).describe('Condition UUID'),
        }).describe('Condition'),
        'description?': type('string').describe(
          'Product description. Please keep formatting to a minimum.',
        ),
        'exclusive_channel?': type("'seller_site' | 'reverb' | 'none'").describe(
          "Currently for users of seller sites only, this allows you to have a listing available only to your seller site by setting this to 'seller_site'",
        ),
        'finish?': type('string').describe("Finish, e.g. 'Sunburst'"),
        'has_inventory?': type('boolean').describe('Set true if selling more than one'),
        'inventory?': type('number.integer').describe(
          'Number of items available for sale. Reverb will increment and decrement automatically.',
        ),
        'location?': type({
          'country_code?': type('string').describe('Ex: US'),
          'locality?': type('string').describe('Ex: Chicago'),
          'region?': type('string').describe('Ex: IL'),
        }),
        'make?': type('string').describe('ex: Fender, Gibson'),
        'model?': type('string').describe('ex: Stratocaster, SG'),
        'multi_item?': type('boolean').describe(
          'Specifies if the listing is a bundle of multiple individual items',
        ),
        'offers_enabled?': type('boolean').describe(
          'Whether the listing accepts negotiated offers (default: true)',
        ),
        'origin_country_code?': type('string').describe(
          'Country of origin/manufacture, ISO code (e.g: US)',
        ),
        'photos?': type('string[]').describe(
          "An array of image URLs. Ex: ['http://my.site.com/image.jpg']",
        ),
        'preorder_info?': type({
          'lead_time?': type('number.integer').describe(
            'The amount of time before the item will be ready to ship. When lead_time is submitted it is converted into days and added to the current date to produce `estimated_ship_date` in the response body of the request.',
          ),
          lead_time_unit: type("'days' | 'weeks'").describe(
            'The unit of time which lead_time is measured in',
          ),
          'ship_date?': type('string').describe(
            'The date the item will be available to ship. In the response body of the request, `estimated_ship_date`, will be the same as ship_date. Date must be ISO8601 format - e.g: 2015-04-09T10:52:23-00:00.',
          ),
        }).describe(
          'Create or update a preorder listing. Requires opt-in. Please contact sales@reverb.com if you would like to activate this feature.',
        ),
        'price?': type({
          amount: type('string').describe(
            'The amount of money being expressed, as a POSIX-compliant decimal number',
          ),
          currency: type("'USD' | 'CAD' | 'EUR' | 'GBP' | 'AUD' | 'JPY' | 'NZD' | 'MXN'").describe(
            'The currency the money will be expressed in',
          ),
        }),
        'prop_65_warning?': type('string').describe(
          "If your listing contains chemicals that are required to be reported under California Prop 65, please provide your warning statement. We will add the required 'Warning' label and link to California's information page, so you only need to provide the body of the warning. For more information, see https://www.p65warnings.ca.gov/new-proposition-65-warnings",
        ),
        'publish?': type('boolean').describe('Publish your listing if draft'),
        'seller?': type({ 'paypal_email?': 'string' }),
        'seller_cost?': type('string').describe(
          'Cost of goods in your currency as a POSIX-compliant decimal number (internal use only, not shown to buyers)',
        ),
        'shipping?': type({
          'local?': type('boolean').describe('True if you offer local pickup'),
          'rates?': type(
            type({
              'rate?': type({
                amount: type('string').describe(
                  'The amount of money being expressed, as a POSIX-compliant decimal number',
                ),
                currency: type(
                  "'USD' | 'CAD' | 'EUR' | 'GBP' | 'AUD' | 'JPY' | 'NZD' | 'MXN'",
                ).describe('The currency the money will be expressed in'),
              }),
              'region_code?': type('string').describe(
                'Country code or subregion/superregion code. Full list of codes at /api/shipping/regions',
              ),
            }),
          )
            .array()
            .describe('List of shipping rates. Set to null to clear rates.'),
        }),
        'shipping_profile_id?': type('string').describe("id of a shop's shipping profile"),
        'shipping_profile_name?': type('string').describe(
          'DEPRECATED, please use shipping_profile_id. Name of a shipping profile',
        ),
        'sku?': type('string').describe('Unique identifier for product'),
        'sold_as_is?': type('boolean').describe('This item is sold As-Is and cannot be returned'),
        'storage_location?': type('string').describe(
          'Internal note used by sellers to back reference their catalog system when entering a listing',
        ),
        'tax_exempt?': type('boolean').describe('Listing is exempt from taxes / VAT'),
        'title?': type('string').describe('Title of your listing'),
        'upc?': type('string').describe('Valid UPC code'),
        'upc_does_not_apply?': type('boolean').describe(
          'True if a brand new product has no UPC code, ie for a handmade or custom item',
        ),
        'videos?': type(type({ link: type('string').describe('Valid YouTube url') }))
          .array()
          .describe('List of YouTube video urls. Note: ONLY ONE ALLOWED'),
        'year?': type('string').describe('Supports many formats. Ex: 1979, mid-70s, late 90s'),
      }),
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
        'accepts_gift_cards?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .input(type({ id: type('string') })),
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
      type({
        id: type('string'),
        'message?': type('string').describe('Message to include with counter offer'),
        price: type('string').describe('Offer price'),
        'shipping_price?': type('string').describe('Shipping price (sellers only)'),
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
    .input(type({ listing_id: type('string') })),
  postListingsListingIdBumpBudgetType: oc
    .route({
      method: 'POST',
      path: '/listings/{listing_id}/bump/{budget_type}',
      tags: ['listings'],
      summary: 'Bump a listing',
      description: 'Bump a listing',
      successStatus: 201,
    })
    .input(type({ listing_id: type('string'), budget_type: type('string') })),
  postListingsListingIdConversations: oc
    .route({
      method: 'POST',
      path: '/listings/{listing_id}/conversations',
      tags: ['listings'],
      summary: 'Start a conversation with a seller',
      description: 'Start a conversation with a seller',
      successStatus: 201,
    })
    .input(type({ listing_id: type('string'), body: type('string') })),
  getListingsListingIdImages: oc
    .route({
      method: 'GET',
      path: '/listings/{listing_id}/images',
      tags: ['listings'],
      summary: 'View the images associated with a particular listing',
      description: 'View the images associated with a particular listing',
    })
    .input(type({ listing_id: type('string') })),
  deleteListingsListingIdImagesImageId: oc
    .route({
      method: 'DELETE',
      path: '/listings/{listing_id}/images/{image_id}',
      tags: ['listings'],
      summary: 'Delete an image from a listing',
      description: 'Delete an image from a listing',
      successStatus: 204,
    })
    .input(type({ listing_id: type('string'), image_id: type('string') })),
  getListingsListingIdSales: oc
    .route({
      method: 'GET',
      path: '/listings/{listing_id}/sales',
      tags: ['listings'],
      summary: 'See all sales that include a listing.',
      description: 'See all sales that include a listing.',
    })
    .input(type({ listing_id: type('string') })),
  getListingsSlug: oc
    .route({
      method: 'GET',
      path: '/listings/{slug}',
      tags: ['listings'],
      summary: 'Listing details',
      description: 'Listing details',
    })
    .input(type({ slug: type('string') })),
  putListingsSlug: oc
    .route({
      method: 'PUT',
      path: '/listings/{slug}',
      tags: ['listings'],
      summary: 'Update a listing',
      description: 'Update a listing',
    })
    .input(
      type({
        slug: type('string'),
        'categories?': type(
          type({ 'uuid?': type('string').describe('UUID of the category for this listing.') }),
        ).array(),
        'condition?': type({
          uuid: type(
            "'fbf35668-96a0-4baa-bcde-ab18d6b1b329' | '6a9dfcad-600b-46c8-9e08-ce6e5057921e' | '98777886-76d0-44c8-865e-bb40e669e934' | 'f7a3f48c-972a-44c6-b01a-0cd27488d3f6' | 'ae4d9114-1bd7-4ec5-a4ba-6653af5ac84d' | 'df268ad1-c462-4ba6-b6db-e007e23922ea' | 'ac5b9c1e-dc78-466d-b0b3-7cf712967a48' | '6db7df88-293b-4017-a1c1-cdb5e599fa1a' | '9225283f-60c2-4413-ad18-1f5eba7a856f' | '7c3f45de-2ae0-4c81-8400-fdb6b1d74890'",
          ).describe('Condition UUID'),
        }).describe('Condition'),
        'description?': type('string').describe(
          'Product description. Please keep formatting to a minimum.',
        ),
        'exclusive_channel?': type("'seller_site' | 'reverb' | 'none'").describe(
          "Currently for users of seller sites only, this allows you to have a listing available only to your seller site by setting this to 'seller_site'",
        ),
        'finish?': type('string').describe("Finish, e.g. 'Sunburst'"),
        'has_inventory?': type('boolean').describe('Set true if selling more than one'),
        'inventory?': type('number.integer').describe(
          'Number of items available for sale. Reverb will increment and decrement automatically.',
        ),
        'location?': type({
          'country_code?': type('string').describe('Ex: US'),
          'locality?': type('string').describe('Ex: Chicago'),
          'region?': type('string').describe('Ex: IL'),
        }),
        'make?': type('string').describe('ex: Fender, Gibson'),
        'model?': type('string').describe('ex: Stratocaster, SG'),
        'multi_item?': type('boolean').describe(
          'Specifies if the listing is a bundle of multiple individual items',
        ),
        'offers_enabled?': type('boolean').describe(
          'Whether the listing accepts negotiated offers (default: true)',
        ),
        'origin_country_code?': type('string').describe(
          'Country of origin/manufacture, ISO code (e.g: US)',
        ),
        'photos?': type('string[]').describe(
          "An array of image URLs. Ex: ['http://my.site.com/image.jpg']",
        ),
        'preorder_info?': type({
          'lead_time?': type('number.integer').describe(
            'The amount of time before the item will be ready to ship. When lead_time is submitted it is converted into days and added to the current date to produce `estimated_ship_date` in the response body of the request.',
          ),
          lead_time_unit: type("'days' | 'weeks'").describe(
            'The unit of time which lead_time is measured in',
          ),
          'ship_date?': type('string').describe(
            'The date the item will be available to ship. In the response body of the request, `estimated_ship_date`, will be the same as ship_date. Date must be ISO8601 format - e.g: 2015-04-09T10:52:23-00:00.',
          ),
        }).describe(
          'Create or update a preorder listing. Requires opt-in. Please contact sales@reverb.com if you would like to activate this feature.',
        ),
        'price?': type({
          amount: type('string').describe(
            'The amount of money being expressed, as a POSIX-compliant decimal number',
          ),
          currency: type("'USD' | 'CAD' | 'EUR' | 'GBP' | 'AUD' | 'JPY' | 'NZD' | 'MXN'").describe(
            'The currency the money will be expressed in',
          ),
        }),
        'prop_65_warning?': type('string').describe(
          "If your listing contains chemicals that are required to be reported under California Prop 65, please provide your warning statement. We will add the required 'Warning' label and link to California's information page, so you only need to provide the body of the warning. For more information, see https://www.p65warnings.ca.gov/new-proposition-65-warnings",
        ),
        'publish?': type('boolean').describe('Publish your listing if draft'),
        'seller?': type({ 'paypal_email?': 'string' }),
        'seller_cost?': type('string').describe(
          'Cost of goods in your currency as a POSIX-compliant decimal number (internal use only, not shown to buyers)',
        ),
        'shipping?': type({
          'local?': type('boolean').describe('True if you offer local pickup'),
          'rates?': type(
            type({
              'rate?': type({
                amount: type('string').describe(
                  'The amount of money being expressed, as a POSIX-compliant decimal number',
                ),
                currency: type(
                  "'USD' | 'CAD' | 'EUR' | 'GBP' | 'AUD' | 'JPY' | 'NZD' | 'MXN'",
                ).describe('The currency the money will be expressed in'),
              }),
              'region_code?': type('string').describe(
                'Country code or subregion/superregion code. Full list of codes at /api/shipping/regions',
              ),
            }),
          )
            .array()
            .describe('List of shipping rates. Set to null to clear rates.'),
        }),
        'shipping_profile_id?': type('string').describe("id of a shop's shipping profile"),
        'shipping_profile_name?': type('string').describe(
          'DEPRECATED, please use shipping_profile_id. Name of a shipping profile',
        ),
        'sku?': type('string').describe('Unique identifier for product'),
        'sold_as_is?': type('boolean').describe('This item is sold As-Is and cannot be returned'),
        'storage_location?': type('string').describe(
          'Internal note used by sellers to back reference their catalog system when entering a listing',
        ),
        'tax_exempt?': type('boolean').describe('Listing is exempt from taxes / VAT'),
        'title?': type('string').describe('Title of your listing'),
        'upc?': type('string').describe('Valid UPC code'),
        'upc_does_not_apply?': type('boolean').describe(
          'True if a brand new product has no UPC code, ie for a handmade or custom item',
        ),
        'videos?': type(type({ link: type('string').describe('Valid YouTube url') }))
          .array()
          .describe('List of YouTube video urls. Note: ONLY ONE ALLOWED'),
        'year?': type('string').describe('Supports many formats. Ex: 1979, mid-70s, late 90s'),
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
    .input(type({ slug: type('string') })),
  getListingsSlugEdit: oc
    .route({
      method: 'GET',
      path: '/listings/{slug}/edit',
      tags: ['listings'],
      summary: 'Edit listing.',
      description: 'Edit listing.',
    })
    .input(type({ slug: type('string') })),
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
      type({
        slug: type('string'),
        'description?': type('string').describe(
          'User input description specifying what is flag-worthy about this listing',
        ),
        reason: type('string').describe(
          "Valid reasons: 'Sexuality/nudity', 'Hateful or inappropriate speech', 'Item not as described or potential fraud', 'Trademark infringement', 'Other'",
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
    .input(type({ slug: type('string') })),
  postListingsSlugReviews: oc
    .route({
      method: 'POST',
      path: '/listings/{slug}/reviews',
      tags: ['listings'],
      summary: 'Create a review for a listing',
      description: 'Create a review for a listing',
      successStatus: 201,
    })
    .input(type({ slug: type('string') })),
  getListingsSlugSimilarListings: oc
    .route({
      method: 'GET',
      path: '/listings/{slug}/similar_listings',
      tags: ['listings'],
      summary: 'Listing details',
      description: 'Listing details',
    })
    .input(type({ slug: type('string') })),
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
    .input(type({ address_id: type('string') })),
  deleteMyAddressesAddressId: oc
    .route({
      method: 'DELETE',
      path: '/my/addresses/{address_id}',
      tags: ['my'],
      summary: 'Delete an existing address in your address book',
      description: 'Delete an existing address in your address book',
      successStatus: 204,
    })
    .input(type({ address_id: type('string') })),
  getMyConversations: oc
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
      type({
        body: type('string').describe('The body of the message'),
        'cloudinary_photos?': type('string[]').describe(
          'An array of cloudinary data hashes (Reverb internal use only).',
        ),
        'listing_id?': type('number.integer').describe('The id of the listing being discussed'),
        'recipient_id?': type('number.integer').describe(
          'The id of the user you are trying to contact',
        ),
        'recipient_uuid?': type('string').describe(
          'The uuid of the user you are trying to contact',
        ),
        'shop_id?': type('string').describe('The id of the shop you are trying to contact'),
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
    .input(type({ conversation_id: type('string'), body: type('string') })),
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
    .input(type({ id: type('string') })),
  putMyConversationsId: oc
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
    .input(type({ product_id: type('string') })),
  deleteMyCuratedSetProductProductId: oc
    .route({
      method: 'DELETE',
      path: '/my/curated_set/product/{product_id}',
      tags: ['my'],
      successStatus: 204,
    })
    .input(type({ product_id: type('string') })),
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
    .input(type({ category_uuids: 'string' })),
  getMyFollowsBrandsSlug: oc
    .route({
      method: 'GET',
      path: '/my/follows/brands/{slug}',
      tags: ['my'],
      summary: 'Follow status for a brand',
      description: 'Follow status for a brand',
    })
    .input(type({ slug: type('string') })),
  postMyFollowsBrandsSlug: oc
    .route({
      method: 'POST',
      path: '/my/follows/brands/{slug}',
      tags: ['my'],
      summary: 'Follow a brand',
      description: 'Follow a brand',
      successStatus: 201,
    })
    .input(type({ slug: type('string') })),
  deleteMyFollowsBrandsSlug: oc
    .route({
      method: 'DELETE',
      path: '/my/follows/brands/{slug}',
      tags: ['my'],
      summary: 'Unfollow a brand',
      description: 'Unfollow a brand',
      successStatus: 204,
    })
    .input(type({ slug: type('string') })),
  getMyFollowsCategoriesCategorySubcategory: oc
    .route({
      method: 'GET',
      path: '/my/follows/categories/{category}/{subcategory}',
      tags: ['my'],
      summary: 'Follow status for a subcategory',
      description: 'Follow status for a subcategory',
    })
    .input(type({ category: type('string'), subcategory: type('string') })),
  postMyFollowsCategoriesCategorySubcategory: oc
    .route({
      method: 'POST',
      path: '/my/follows/categories/{category}/{subcategory}',
      tags: ['my'],
      summary: 'Follow a subcategory',
      description: 'Follow a subcategory',
      successStatus: 201,
    })
    .input(type({ category: type('string'), subcategory: type('string') })),
  deleteMyFollowsCategoriesCategorySubcategory: oc
    .route({
      method: 'DELETE',
      path: '/my/follows/categories/{category}/{subcategory}',
      tags: ['my'],
      summary: 'Unfollow a subcategory',
      description: 'Unfollow a subcategory',
      successStatus: 204,
    })
    .input(type({ category: type('string'), subcategory: type('string') })),
  getMyFollowsCategoriesIdentifier: oc
    .route({
      method: 'GET',
      path: '/my/follows/categories/{identifier}',
      tags: ['my'],
      summary: 'Follow status for a category',
      description: 'Follow status for a category',
    })
    .input(type({ identifier: type('string') })),
  postMyFollowsCategoriesIdentifier: oc
    .route({
      method: 'POST',
      path: '/my/follows/categories/{identifier}',
      tags: ['my'],
      summary: 'Follow a category',
      description: 'Follow a category',
      successStatus: 201,
    })
    .input(type({ identifier: type('string') })),
  deleteMyFollowsCategoriesIdentifier: oc
    .route({
      method: 'DELETE',
      path: '/my/follows/categories/{identifier}',
      tags: ['my'],
      summary: 'Unfollow a category',
      description: 'Unfollow a category',
      successStatus: 204,
    })
    .input(type({ identifier: type('string') })),
  postMyFollowsCategoriesUuid: oc
    .route({
      method: 'POST',
      path: '/my/follows/categories/{uuid}',
      tags: ['my'],
      summary: 'Follow a category',
      description: 'Follow a category',
      successStatus: 201,
    })
    .input(type({ uuid: type('string') })),
  getMyFollowsCollectionsSlug: oc
    .route({
      method: 'GET',
      path: '/my/follows/collections/{slug}',
      tags: ['my'],
      summary: 'Follow status for a collection',
      description: 'Follow status for a collection',
    })
    .input(type({ slug: type('string') })),
  postMyFollowsCollectionsSlug: oc
    .route({
      method: 'POST',
      path: '/my/follows/collections/{slug}',
      tags: ['my'],
      summary: 'Follow a collection',
      description: 'Follow a collection',
      successStatus: 201,
    })
    .input(type({ slug: type('string') })),
  deleteMyFollowsCollectionsSlug: oc
    .route({
      method: 'DELETE',
      path: '/my/follows/collections/{slug}',
      tags: ['my'],
      summary: 'Unfollow a collection',
      description: 'Unfollow a collection',
      successStatus: 204,
    })
    .input(type({ slug: type('string') })),
  getMyFollowsHandpickedSlug: oc
    .route({
      method: 'GET',
      path: '/my/follows/handpicked/{slug}',
      tags: ['my'],
      summary: 'Follow status for a handpicked collection',
      description: 'Follow status for a handpicked collection',
    })
    .input(type({ slug: type('string') })),
  postMyFollowsHandpickedSlug: oc
    .route({
      method: 'POST',
      path: '/my/follows/handpicked/{slug}',
      tags: ['my'],
      summary: 'Follow a handpicked collection',
      description: 'Follow a handpicked collection',
      successStatus: 201,
    })
    .input(type({ slug: type('string') })),
  deleteMyFollowsHandpickedSlug: oc
    .route({
      method: 'DELETE',
      path: '/my/follows/handpicked/{slug}',
      tags: ['my'],
      summary: 'Unfollow a handpicked collection',
      description: 'Unfollow a handpicked collection',
      successStatus: 204,
    })
    .input(type({ slug: type('string') })),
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
        'ships_to?': type('string').describe(
          'Limit search to items that ship to this country code',
        ),
        'shop?': type('string').describe('Slug of shop to search'),
        'shop_id?': type('string').describe('ID of shop to search'),
        'watchers_count_min?': type('number.integer').describe(
          'Minimum number of watchers (used to find popular items)',
        ),
        'year_max?': type('number.integer').describe('Maximum year of manufacture'),
        'year_min?': type('number.integer').describe('Minumum year of manufacture'),
      }),
    ),
  getMyFollowsShopsSlug: oc
    .route({
      method: 'GET',
      path: '/my/follows/shops/{slug}',
      tags: ['my'],
      summary: 'Follow status for a shop',
      description: 'Follow status for a shop',
    })
    .input(type({ slug: type('string') })),
  postMyFollowsShopsSlug: oc
    .route({
      method: 'POST',
      path: '/my/follows/shops/{slug}',
      tags: ['my'],
      summary: 'Follow a shop',
      description: 'Follow a shop',
      successStatus: 201,
    })
    .input(type({ slug: type('string') })),
  deleteMyFollowsShopsSlug: oc
    .route({
      method: 'DELETE',
      path: '/my/follows/shops/{slug}',
      tags: ['my'],
      summary: 'Unfollow a shop',
      description: 'Unfollow a shop',
      successStatus: 204,
    })
    .input(type({ slug: type('string') })),
  deleteMyFollowsFollowId: oc
    .route({
      method: 'DELETE',
      path: '/my/follows/{follow_id}',
      tags: ['my'],
      summary: 'Delete a follow',
      description: 'Delete a follow',
      successStatus: 204,
    })
    .input(type({ follow_id: type('string') })),
  postMyFollowsFollowIdAlert: oc
    .route({
      method: 'POST',
      path: '/my/follows/{follow_id}/alert',
      tags: ['my'],
      successStatus: 201,
    })
    .input(type({ follow_id: type('string') })),
  deleteMyFollowsFollowIdAlert: oc
    .route({
      method: 'DELETE',
      path: '/my/follows/{follow_id}/alert',
      tags: ['my'],
      successStatus: 204,
    })
    .input(type({ follow_id: type('string') })),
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
        'accepts_gift_cards?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
        'accepts_gift_cards?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      type({
        slug: type('string'),
        reason: type("'not_sold' | 'reverb_sale'").describe(
          'The reason this listing is being ended. Valid reasons: ["not_sold", "reverb_sale"].',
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
    ),
  getMyNegotiationsId: oc
    .route({
      method: 'GET',
      path: '/my/negotiations/{id}',
      tags: ['my'],
      summary: 'Get offer details',
      description: 'Get offer details',
    })
    .input(type({ id: type('string') })),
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
      type({
        id: type('string'),
        'message?': type('string').describe('Message to include with accepted offer'),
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
    .input(type({ id: type('string') })),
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
    .input(type({ uuid: type('string') })),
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
    .input(type({ id: type('string') })),
  postMyOrdersBuyingIdMarkReceived: oc
    .route({
      method: 'POST',
      path: '/my/orders/buying/{id}/mark_received',
      tags: ['my'],
      summary: 'Marks an order as received by the buyer',
      description: 'Marks an order as received by the buyer',
      successStatus: 201,
    })
    .input(type({ id: type('string') })),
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
    .input(type({ buyer_id: type('string') })),
  getMyOrdersSellingByUuidUuid: oc
    .route({ method: 'GET', path: '/my/orders/selling/by_uuid/{uuid}', tags: ['my'] })
    .input(type({ uuid: type('string') })),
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
    .input(type({ id: type('string') })),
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
      type({
        id: type('string'),
        'date?': type('string').describe('Date the item was picked up.'),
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
      type({
        id: type('string'),
        provider: type('string').describe(
          'Shipping provider: One of UPS, USPS, FedEx, DHL Deutschland, DHLExpress, DHLGlobalMail, DHL, Canada Post, CanPar, Royal Mail, PostNL, Australia Post, EMS, La Poste - Colissimo, China Post, GLS, Parcelforce, Purolator, Interlogistica, Correos España, Ukraine Post, DPD Germany, DPD UK, DPD France, Hermes, TNT, Other',
        ),
        send_notification: type('boolean').describe(
          'Should we send an email notification to the buyer',
        ),
        tracking_number: type('string').describe(
          'Tracking number provided by the shipping provider',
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
    .input(type({ order_id: type('string') })),
  getMyPaymentsSelling: oc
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
    ),
  getMyPaymentsSellingId: oc
    .route({
      method: 'GET',
      path: '/my/payments/selling/{id}',
      tags: ['my'],
      summary: 'Get payment',
      description: 'Get payment',
    })
    .input(type({ id: type('string') })),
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
    .input(type({ id: type('string') })),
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
    .input(type({ id: type('string') })),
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
    .input(type({ id: type('string') })),
  deleteMyWishlistId: oc
    .route({
      method: 'DELETE',
      path: '/my/wishlist/{id}',
      tags: ['my'],
      summary: 'Remove a listing from your wishlist',
      description: 'Remove a listing from your wishlist',
      successStatus: 204,
    })
    .input(type({ id: type('string') })),
  getOrdersOrderIdFeedbackBuyer: oc
    .route({
      method: 'GET',
      path: '/orders/{order_id}/feedback/buyer',
      tags: ['orders'],
      summary: "Feedback details for an order's buyer",
      description: "Feedback details for an order's buyer",
    })
    .input(type({ order_id: type('string') })),
  postOrdersOrderIdFeedbackBuyer: oc
    .route({
      method: 'POST',
      path: '/orders/{order_id}/feedback/buyer',
      tags: ['orders'],
      summary: "Add feedback about an order's buyer",
      description: "Add feedback about an order's buyer",
      successStatus: 201,
    })
    .input(type({ order_id: type('string') })),
  getOrdersOrderIdFeedbackSeller: oc
    .route({
      method: 'GET',
      path: '/orders/{order_id}/feedback/seller',
      tags: ['orders'],
      summary: "Feedback details for an order's seller",
      description: "Feedback details for an order's seller",
    })
    .input(type({ order_id: type('string') })),
  postOrdersOrderIdFeedbackSeller: oc
    .route({
      method: 'POST',
      path: '/orders/{order_id}/feedback/seller',
      tags: ['orders'],
      summary: "Add feedback about an order's seller",
      description: "Add feedback about an order's seller",
      successStatus: 201,
    })
    .input(type({ order_id: type('string') })),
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
      type({
        id: type('string'),
        'number_of_months?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'condition?': type('string'),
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
    .input(type({ id: type('string') })),
  putProductsReviewsId: oc
    .route({
      method: 'PUT',
      path: '/products/reviews/{id}',
      tags: ['products'],
      summary: 'Update a review',
      description: 'Update a review',
    })
    .input(
      type({
        id: type('string'),
        'body?': type('string').describe('Content of the review'),
        'rating?': type('number.integer').describe('Rating from 1 to 5'),
        'title?': type('string').describe('Title for the review'),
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
    .input(type({ slug: type('string') })),
  postProductsSlugReviews: oc
    .route({
      method: 'POST',
      path: '/products/{slug}/reviews',
      tags: ['products'],
      summary: 'Create a review for a product',
      description: 'Create a review for a product',
      successStatus: 201,
    })
    .input(type({ slug: type('string') })),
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
    .input(type({ sale_id: type('string') })),
  deleteSalesSaleIdListings: oc
    .route({
      method: 'DELETE',
      path: '/sales/{sale_id}/listings',
      tags: ['sales'],
      summary: 'Remove a listing from a sale',
      description: 'Remove a listing from a sale',
      successStatus: 204,
    })
    .input(type({ sale_id: type('string') })),
  getSalesSlug: oc
    .route({ method: 'GET', path: '/sales/{slug}', tags: ['sales'] })
    .input(type({ slug: type('string') })),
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
      type({
        'address?': type({
          'country_code?': 'string',
          'extended_address?': 'string',
          'locality?': 'string',
          'name?': 'string',
          'phone?': 'string',
          'postal_code?': 'string',
          'region?': 'string',
          'street_address?': 'string',
        }),
        'currency?': "'USD' | 'CAD' | 'EUR' | 'GBP' | 'AUD' | 'JPY' | 'NZD' | 'MXN'",
        'description?': 'string',
        'legal_country_code?': type.enumerated(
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
        ),
        'legal_country_code_confirmed?': 'true',
        'name?': 'string',
        'payment_policy?': 'string',
        'return_policy?': 'string',
        'shipping_policy?': 'string',
        'shop_type?': "'individual' | 'business'",
        'website?': 'string',
      }),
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
    .input(type({ id: type('string') })),
  getShopsShopIdShippingProfiles: oc
    .route({
      method: 'GET',
      path: '/shops/{shop_id}/shipping_profiles',
      tags: ['shops'],
      summary: 'List of shipping profiles for your shop',
      description: 'List of shipping profiles for your shop',
    })
    .input(type({ shop_id: type('string') })),
  getShopsSlug: oc
    .route({
      method: 'GET',
      path: '/shops/{slug}',
      tags: ['shops'],
      summary: 'Get details on a shop.',
      description: 'Get details on a shop.',
    })
    .input(
      type({
        slug: type('string'),
        'include_listing_count?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    .input(type({ slug: type('string') })),
  getShopsSlugFeedbackBuyer: oc
    .route({
      method: 'GET',
      path: '/shops/{slug}/feedback/buyer',
      tags: ['shops'],
      summary: "Get seller's feedback as a buyer",
      description: "Get seller's feedback as a buyer",
    })
    .input(type({ slug: type('string') })),
  getShopsSlugFeedbackSeller: oc
    .route({
      method: 'GET',
      path: '/shops/{slug}/feedback/seller',
      tags: ['shops'],
      summary: "Get seller's feedback as a seller",
      description: "Get seller's feedback as a seller",
    })
    .input(type({ slug: type('string') })),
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
    .input(type({ id: type('string') })),
  deleteWantsId: oc
    .route({
      method: 'DELETE',
      path: '/wants/{id}',
      tags: ['wants'],
      summary: 'Unmark an item wanted.',
      description: 'Unmark an item wanted.',
      successStatus: 204,
    })
    .input(type({ id: type('string') })),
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
      type({
        topic: type(
          "'listings/update' | 'listings/publish' | 'listings/bumps-ran-out' | 'orders/create' | 'orders/update' | 'payments/create' | 'payments/update' | 'app/uninstalled'",
        ).describe(
          'Valid values: listings/update, listings/publish, listings/bumps-ran-out, orders/create, orders/update, payments/create, payments/update, app/uninstalled',
        ),
        url: 'string',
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
    .input(type({ id: type('string') })),
  deleteWebhooksRegistrationsId: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/registrations/{id}',
      tags: ['webhooks'],
      summary: 'Remove a webhook',
      description: 'Remove a webhook',
      successStatus: 204,
    })
    .input(type({ id: type('string') })),
}
