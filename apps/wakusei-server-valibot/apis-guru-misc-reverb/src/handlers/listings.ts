import { os } from '@orpc/server'
import * as v from 'valibot'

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
  .input(v.object({ id: v.string() }))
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
  .input(v.object({ listing_id: v.string() }))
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
  .input(v.object({ listing_id: v.string(), budget_type: v.string() }))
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
  .input(v.object({ listing_id: v.string(), body: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingsListingIdImages = os
  .route({
    method: 'GET',
    path: '/listings/{listing_id}/images',
    tags: ['listings'],
    summary: 'View the images associated with a particular listing',
    description: 'View the images associated with a particular listing',
  })
  .input(v.object({ listing_id: v.string() }))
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
  .input(v.object({ listing_id: v.string(), image_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingsListingIdSales = os
  .route({
    method: 'GET',
    path: '/listings/{listing_id}/sales',
    tags: ['listings'],
    summary: 'See all sales that include a listing.',
    description: 'See all sales that include a listing.',
  })
  .input(v.object({ listing_id: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingsSlug = os
  .route({
    method: 'GET',
    path: '/listings/{slug}',
    tags: ['listings'],
    summary: 'Listing details',
    description: 'Listing details',
  })
  .input(v.object({ slug: v.string() }))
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
  .input(v.object({ slug: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingsSlugEdit = os
  .route({
    method: 'GET',
    path: '/listings/{slug}/edit',
    tags: ['listings'],
    summary: 'Edit listing.',
    description: 'Edit listing.',
  })
  .input(v.object({ slug: v.string() }))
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
    v.object({
      slug: v.string(),
      description: v.optional(
        v.pipe(
          v.string(),
          v.description('User input description specifying what is flag-worthy about this listing'),
        ),
      ),
      reason: v.pipe(
        v.string(),
        v.description(
          "Valid reasons: 'Sexuality/nudity', 'Hateful or inappropriate speech', 'Item not as described or potential fraud', 'Trademark infringement', 'Other'",
        ),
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
  .input(v.object({ slug: v.string() }))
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
  .input(v.object({ slug: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingsSlugSimilarListings = os
  .route({
    method: 'GET',
    path: '/listings/{slug}/similar_listings',
    tags: ['listings'],
    summary: 'Listing details',
    description: 'Listing details',
  })
  .input(v.object({ slug: v.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
