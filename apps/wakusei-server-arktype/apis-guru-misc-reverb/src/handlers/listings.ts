import { os } from '@orpc/server'
import { type } from 'arktype'

export const getListings = os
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

export const postListings = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingsAll = os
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

export const getListingsFacetsSellerLocation = os
  .route({
    method: 'GET',
    path: '/listings/facets/seller_location',
    tags: ['listings'],
    summary: 'Individual facets',
    description: 'Individual facets',
  })
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingsIdNegotiation = os
  .route({
    method: 'GET',
    path: '/listings/{id}/negotiation',
    tags: ['listings'],
    summary: 'Returns the latest negotiation for the requesting user given a listing id',
    description: 'Returns the latest negotiation for the requesting user given a listing id',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListingsIdOffer = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingsListingIdBump = os
  .route({
    method: 'GET',
    path: '/listings/{listing_id}/bump',
    tags: ['listings'],
    summary: 'View available bump tiers and stats for a listing',
    description: 'View available bump tiers and stats for a listing',
  })
  .input(type({ listing_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListingsListingIdBumpBudgetType = os
  .route({
    method: 'POST',
    path: '/listings/{listing_id}/bump/{budget_type}',
    tags: ['listings'],
    summary: 'Bump a listing',
    description: 'Bump a listing',
    successStatus: 201,
  })
  .input(type({ listing_id: type('string'), budget_type: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListingsListingIdConversations = os
  .route({
    method: 'POST',
    path: '/listings/{listing_id}/conversations',
    tags: ['listings'],
    summary: 'Start a conversation with a seller',
    description: 'Start a conversation with a seller',
    successStatus: 201,
  })
  .input(type({ listing_id: type('string'), body: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingsListingIdImages = os
  .route({
    method: 'GET',
    path: '/listings/{listing_id}/images',
    tags: ['listings'],
    summary: 'View the images associated with a particular listing',
    description: 'View the images associated with a particular listing',
  })
  .input(type({ listing_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteListingsListingIdImagesImageId = os
  .route({
    method: 'DELETE',
    path: '/listings/{listing_id}/images/{image_id}',
    tags: ['listings'],
    summary: 'Delete an image from a listing',
    description: 'Delete an image from a listing',
    successStatus: 204,
  })
  .input(type({ listing_id: type('string'), image_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingsListingIdSales = os
  .route({
    method: 'GET',
    path: '/listings/{listing_id}/sales',
    tags: ['listings'],
    summary: 'See all sales that include a listing.',
    description: 'See all sales that include a listing.',
  })
  .input(type({ listing_id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingsSlug = os
  .route({
    method: 'GET',
    path: '/listings/{slug}',
    tags: ['listings'],
    summary: 'Listing details',
    description: 'Listing details',
  })
  .input(type({ slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const putListingsSlug = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteListingsSlug = os
  .route({
    method: 'DELETE',
    path: '/listings/{slug}',
    tags: ['listings'],
    summary: 'Delete a draft listing. Cannot be used on non-drafts.',
    description: 'Delete a draft listing. Cannot be used on non-drafts.',
    successStatus: 204,
  })
  .input(type({ slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingsSlugEdit = os
  .route({
    method: 'GET',
    path: '/listings/{slug}/edit',
    tags: ['listings'],
    summary: 'Edit listing.',
    description: 'Edit listing.',
  })
  .input(type({ slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListingsSlugFlag = os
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
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingsSlugReviews = os
  .route({
    method: 'GET',
    path: '/listings/{slug}/reviews',
    tags: ['listings'],
    summary: 'View reviews of a listing',
    description: 'View reviews of a listing',
  })
  .input(type({ slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postListingsSlugReviews = os
  .route({
    method: 'POST',
    path: '/listings/{slug}/reviews',
    tags: ['listings'],
    summary: 'Create a review for a listing',
    description: 'Create a review for a listing',
    successStatus: 201,
  })
  .input(type({ slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingsSlugSimilarListings = os
  .route({
    method: 'GET',
    path: '/listings/{slug}/similar_listings',
    tags: ['listings'],
    summary: 'Listing details',
    description: 'Listing details',
  })
  .input(type({ slug: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
