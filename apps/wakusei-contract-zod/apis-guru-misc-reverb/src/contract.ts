import { oc } from '@orpc/contract'
import * as z from 'zod'

export const contract = {
  getArticles: oc.route({ method: 'GET', path: '/articles', tags: ['articles'] }).input(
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
      query: z.string().exactOptional(),
      exclude_featured: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
    .input(z.object({ product_type: z.string(), category: z.string() })),
  getCategoriesUuid: oc
    .route({
      method: 'GET',
      path: '/categories/{uuid}',
      tags: ['categories'],
      summary: 'Get category details',
      description: 'Get category details',
    })
    .input(z.object({ uuid: z.string() })),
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
    .input(z.object({ id: z.string().exactOptional(), slug: z.string().exactOptional() })),
  getComparisonShoppingPagesId: oc
    .route({
      method: 'GET',
      path: '/comparison_shopping_pages/{id}',
      tags: ['comparison_shopping_pages'],
    })
    .input(z.object({ id: z.string() })),
  getComparisonShoppingPagesIdListings: oc
    .route({
      method: 'GET',
      path: '/comparison_shopping_pages/{id}/listings',
      tags: ['comparison_shopping_pages'],
      summary: 'Return new or used listings for a comparison shopping page',
      description: 'Return new or used listings for a comparison shopping page',
    })
    .input(
      z.object({
        id: z.string(),
        condition: z.string(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(24)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ id: z.string() })),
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
      z.object({
        conversation_id: z.string(),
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
      z.object({
        id: z.string(),
        message: z
          .string()
          .meta({ description: 'Message to include with counter offer' })
          .exactOptional(),
        price: z.string().meta({ description: 'Offer price' }),
        shipping_price: z
          .string()
          .meta({ description: 'Shipping price (sellers only)' })
          .exactOptional(),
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
    .input(z.object({ id: z.string().exactOptional(), slug: z.string().exactOptional() })),
  getCspsId: oc
    .route({ method: 'GET', path: '/csps/{id}', tags: ['csps'] })
    .input(z.object({ id: z.string() })),
  getCuratedSetsSlug: oc
    .route({ method: 'GET', path: '/curated_sets/{slug}', tags: ['curated_sets'] })
    .input(z.object({ slug: z.string() })),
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
    .input(z.object({ feedback_id: z.string() })),
  getHandpickedSlug: oc
    .route({
      method: 'GET',
      path: '/handpicked/{slug}',
      tags: ['handpicked'],
      summary: 'Get results from a handpicked collection',
      description: 'Get results from a handpicked collection',
    })
    .input(
      z.object({
        slug: z.string(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        year_min: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(24)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        year_min: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(24)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        categories: z
          .array(
            z.object({
              uuid: z
                .string()
                .meta({ description: 'UUID of the category for this listing.' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        condition: z
          .object({
            uuid: z
              .enum([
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
              ])
              .meta({ description: 'Condition UUID' }),
          })
          .meta({ description: 'Condition' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Product description. Please keep formatting to a minimum.' })
          .exactOptional(),
        exclusive_channel: z
          .enum(['seller_site', 'reverb', 'none'])
          .meta({
            description:
              "Currently for users of seller sites only, this allows you to have a listing available only to your seller site by setting this to 'seller_site'",
          })
          .exactOptional(),
        finish: z.string().meta({ description: "Finish, e.g. 'Sunburst'" }).exactOptional(),
        has_inventory: z
          .boolean()
          .meta({ description: 'Set true if selling more than one' })
          .exactOptional(),
        inventory: z
          .int()
          .meta({
            description:
              'Number of items available for sale. Reverb will increment and decrement automatically.',
          })
          .exactOptional(),
        location: z
          .object({
            country_code: z.string().meta({ description: 'Ex: US' }).exactOptional(),
            locality: z.string().meta({ description: 'Ex: Chicago' }).exactOptional(),
            region: z.string().meta({ description: 'Ex: IL' }).exactOptional(),
          })
          .exactOptional(),
        make: z.string().meta({ description: 'ex: Fender, Gibson' }).exactOptional(),
        model: z.string().meta({ description: 'ex: Stratocaster, SG' }).exactOptional(),
        multi_item: z
          .boolean()
          .meta({
            description: 'Specifies if the listing is a bundle of multiple individual items',
          })
          .exactOptional(),
        offers_enabled: z
          .boolean()
          .meta({ description: 'Whether the listing accepts negotiated offers (default: true)' })
          .exactOptional(),
        origin_country_code: z
          .string()
          .meta({ description: 'Country of origin/manufacture, ISO code (e.g: US)' })
          .exactOptional(),
        photos: z
          .array(z.string())
          .meta({ description: "An array of image URLs. Ex: ['http://my.site.com/image.jpg']" })
          .exactOptional(),
        preorder_info: z
          .object({
            lead_time: z
              .int()
              .meta({
                description:
                  'The amount of time before the item will be ready to ship. When lead_time is submitted it is converted into days and added to the current date to produce `estimated_ship_date` in the response body of the request.',
              })
              .exactOptional(),
            lead_time_unit: z
              .enum(['days', 'weeks'])
              .meta({ description: 'The unit of time which lead_time is measured in' }),
            ship_date: z
              .string()
              .meta({
                description:
                  'The date the item will be available to ship. In the response body of the request, `estimated_ship_date`, will be the same as ship_date. Date must be ISO8601 format - e.g: 2015-04-09T10:52:23-00:00.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Create or update a preorder listing. Requires opt-in. Please contact sales@reverb.com if you would like to activate this feature.',
          })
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
        prop_65_warning: z
          .string()
          .meta({
            description:
              "If your listing contains chemicals that are required to be reported under California Prop 65, please provide your warning statement. We will add the required 'Warning' label and link to California's information page, so you only need to provide the body of the warning. For more information, see https://www.p65warnings.ca.gov/new-proposition-65-warnings",
          })
          .exactOptional(),
        publish: z.boolean().meta({ description: 'Publish your listing if draft' }).exactOptional(),
        seller: z.object({ paypal_email: z.string().exactOptional() }).exactOptional(),
        seller_cost: z
          .string()
          .meta({
            description:
              'Cost of goods in your currency as a POSIX-compliant decimal number (internal use only, not shown to buyers)',
          })
          .exactOptional(),
        shipping: z
          .object({
            local: z
              .boolean()
              .meta({ description: 'True if you offer local pickup' })
              .exactOptional(),
            rates: z
              .array(
                z.object({
                  rate: z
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
                  region_code: z
                    .string()
                    .meta({
                      description:
                        'Country code or subregion/superregion code. Full list of codes at /api/shipping/regions',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'List of shipping rates. Set to null to clear rates.' })
              .exactOptional(),
          })
          .exactOptional(),
        shipping_profile_id: z
          .string()
          .meta({ description: "id of a shop's shipping profile" })
          .exactOptional(),
        shipping_profile_name: z
          .string()
          .meta({
            description: 'DEPRECATED, please use shipping_profile_id. Name of a shipping profile',
          })
          .exactOptional(),
        sku: z.string().meta({ description: 'Unique identifier for product' }).exactOptional(),
        sold_as_is: z
          .boolean()
          .meta({ description: 'This item is sold As-Is and cannot be returned' })
          .exactOptional(),
        storage_location: z
          .string()
          .meta({
            description:
              'Internal note used by sellers to back reference their catalog system when entering a listing',
          })
          .exactOptional(),
        tax_exempt: z
          .boolean()
          .meta({ description: 'Listing is exempt from taxes / VAT' })
          .exactOptional(),
        title: z.string().meta({ description: 'Title of your listing' }).exactOptional(),
        upc: z.string().meta({ description: 'Valid UPC code' }).exactOptional(),
        upc_does_not_apply: z
          .boolean()
          .meta({
            description:
              'True if a brand new product has no UPC code, ie for a handmade or custom item',
          })
          .exactOptional(),
        videos: z
          .array(z.object({ link: z.string().meta({ description: 'Valid YouTube url' }) }))
          .meta({ description: 'List of YouTube video urls. Note: ONLY ONE ALLOWED' })
          .exactOptional(),
        year: z
          .string()
          .meta({ description: 'Supports many formats. Ex: 1979, mid-70s, late 90s' })
          .exactOptional(),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        year_min: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(24)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ id: z.string() })),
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
      z.object({
        id: z.string(),
        message: z
          .string()
          .meta({ description: 'Message to include with counter offer' })
          .exactOptional(),
        price: z.string().meta({ description: 'Offer price' }),
        shipping_price: z
          .string()
          .meta({ description: 'Shipping price (sellers only)' })
          .exactOptional(),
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
    .input(z.object({ listing_id: z.string() })),
  postListingsListingIdBumpBudgetType: oc
    .route({
      method: 'POST',
      path: '/listings/{listing_id}/bump/{budget_type}',
      tags: ['listings'],
      summary: 'Bump a listing',
      description: 'Bump a listing',
      successStatus: 201,
    })
    .input(z.object({ listing_id: z.string(), budget_type: z.string() })),
  postListingsListingIdConversations: oc
    .route({
      method: 'POST',
      path: '/listings/{listing_id}/conversations',
      tags: ['listings'],
      summary: 'Start a conversation with a seller',
      description: 'Start a conversation with a seller',
      successStatus: 201,
    })
    .input(z.object({ listing_id: z.string(), body: z.string() })),
  getListingsListingIdImages: oc
    .route({
      method: 'GET',
      path: '/listings/{listing_id}/images',
      tags: ['listings'],
      summary: 'View the images associated with a particular listing',
      description: 'View the images associated with a particular listing',
    })
    .input(z.object({ listing_id: z.string() })),
  deleteListingsListingIdImagesImageId: oc
    .route({
      method: 'DELETE',
      path: '/listings/{listing_id}/images/{image_id}',
      tags: ['listings'],
      summary: 'Delete an image from a listing',
      description: 'Delete an image from a listing',
      successStatus: 204,
    })
    .input(z.object({ listing_id: z.string(), image_id: z.string() })),
  getListingsListingIdSales: oc
    .route({
      method: 'GET',
      path: '/listings/{listing_id}/sales',
      tags: ['listings'],
      summary: 'See all sales that include a listing.',
      description: 'See all sales that include a listing.',
    })
    .input(z.object({ listing_id: z.string() })),
  getListingsSlug: oc
    .route({
      method: 'GET',
      path: '/listings/{slug}',
      tags: ['listings'],
      summary: 'Listing details',
      description: 'Listing details',
    })
    .input(z.object({ slug: z.string() })),
  putListingsSlug: oc
    .route({
      method: 'PUT',
      path: '/listings/{slug}',
      tags: ['listings'],
      summary: 'Update a listing',
      description: 'Update a listing',
    })
    .input(
      z.object({
        slug: z.string(),
        categories: z
          .array(
            z.object({
              uuid: z
                .string()
                .meta({ description: 'UUID of the category for this listing.' })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        condition: z
          .object({
            uuid: z
              .enum([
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
              ])
              .meta({ description: 'Condition UUID' }),
          })
          .meta({ description: 'Condition' })
          .exactOptional(),
        description: z
          .string()
          .meta({ description: 'Product description. Please keep formatting to a minimum.' })
          .exactOptional(),
        exclusive_channel: z
          .enum(['seller_site', 'reverb', 'none'])
          .meta({
            description:
              "Currently for users of seller sites only, this allows you to have a listing available only to your seller site by setting this to 'seller_site'",
          })
          .exactOptional(),
        finish: z.string().meta({ description: "Finish, e.g. 'Sunburst'" }).exactOptional(),
        has_inventory: z
          .boolean()
          .meta({ description: 'Set true if selling more than one' })
          .exactOptional(),
        inventory: z
          .int()
          .meta({
            description:
              'Number of items available for sale. Reverb will increment and decrement automatically.',
          })
          .exactOptional(),
        location: z
          .object({
            country_code: z.string().meta({ description: 'Ex: US' }).exactOptional(),
            locality: z.string().meta({ description: 'Ex: Chicago' }).exactOptional(),
            region: z.string().meta({ description: 'Ex: IL' }).exactOptional(),
          })
          .exactOptional(),
        make: z.string().meta({ description: 'ex: Fender, Gibson' }).exactOptional(),
        model: z.string().meta({ description: 'ex: Stratocaster, SG' }).exactOptional(),
        multi_item: z
          .boolean()
          .meta({
            description: 'Specifies if the listing is a bundle of multiple individual items',
          })
          .exactOptional(),
        offers_enabled: z
          .boolean()
          .meta({ description: 'Whether the listing accepts negotiated offers (default: true)' })
          .exactOptional(),
        origin_country_code: z
          .string()
          .meta({ description: 'Country of origin/manufacture, ISO code (e.g: US)' })
          .exactOptional(),
        photos: z
          .array(z.string())
          .meta({ description: "An array of image URLs. Ex: ['http://my.site.com/image.jpg']" })
          .exactOptional(),
        preorder_info: z
          .object({
            lead_time: z
              .int()
              .meta({
                description:
                  'The amount of time before the item will be ready to ship. When lead_time is submitted it is converted into days and added to the current date to produce `estimated_ship_date` in the response body of the request.',
              })
              .exactOptional(),
            lead_time_unit: z
              .enum(['days', 'weeks'])
              .meta({ description: 'The unit of time which lead_time is measured in' }),
            ship_date: z
              .string()
              .meta({
                description:
                  'The date the item will be available to ship. In the response body of the request, `estimated_ship_date`, will be the same as ship_date. Date must be ISO8601 format - e.g: 2015-04-09T10:52:23-00:00.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              'Create or update a preorder listing. Requires opt-in. Please contact sales@reverb.com if you would like to activate this feature.',
          })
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
        prop_65_warning: z
          .string()
          .meta({
            description:
              "If your listing contains chemicals that are required to be reported under California Prop 65, please provide your warning statement. We will add the required 'Warning' label and link to California's information page, so you only need to provide the body of the warning. For more information, see https://www.p65warnings.ca.gov/new-proposition-65-warnings",
          })
          .exactOptional(),
        publish: z.boolean().meta({ description: 'Publish your listing if draft' }).exactOptional(),
        seller: z.object({ paypal_email: z.string().exactOptional() }).exactOptional(),
        seller_cost: z
          .string()
          .meta({
            description:
              'Cost of goods in your currency as a POSIX-compliant decimal number (internal use only, not shown to buyers)',
          })
          .exactOptional(),
        shipping: z
          .object({
            local: z
              .boolean()
              .meta({ description: 'True if you offer local pickup' })
              .exactOptional(),
            rates: z
              .array(
                z.object({
                  rate: z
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
                  region_code: z
                    .string()
                    .meta({
                      description:
                        'Country code or subregion/superregion code. Full list of codes at /api/shipping/regions',
                    })
                    .exactOptional(),
                }),
              )
              .meta({ description: 'List of shipping rates. Set to null to clear rates.' })
              .exactOptional(),
          })
          .exactOptional(),
        shipping_profile_id: z
          .string()
          .meta({ description: "id of a shop's shipping profile" })
          .exactOptional(),
        shipping_profile_name: z
          .string()
          .meta({
            description: 'DEPRECATED, please use shipping_profile_id. Name of a shipping profile',
          })
          .exactOptional(),
        sku: z.string().meta({ description: 'Unique identifier for product' }).exactOptional(),
        sold_as_is: z
          .boolean()
          .meta({ description: 'This item is sold As-Is and cannot be returned' })
          .exactOptional(),
        storage_location: z
          .string()
          .meta({
            description:
              'Internal note used by sellers to back reference their catalog system when entering a listing',
          })
          .exactOptional(),
        tax_exempt: z
          .boolean()
          .meta({ description: 'Listing is exempt from taxes / VAT' })
          .exactOptional(),
        title: z.string().meta({ description: 'Title of your listing' }).exactOptional(),
        upc: z.string().meta({ description: 'Valid UPC code' }).exactOptional(),
        upc_does_not_apply: z
          .boolean()
          .meta({
            description:
              'True if a brand new product has no UPC code, ie for a handmade or custom item',
          })
          .exactOptional(),
        videos: z
          .array(z.object({ link: z.string().meta({ description: 'Valid YouTube url' }) }))
          .meta({ description: 'List of YouTube video urls. Note: ONLY ONE ALLOWED' })
          .exactOptional(),
        year: z
          .string()
          .meta({ description: 'Supports many formats. Ex: 1979, mid-70s, late 90s' })
          .exactOptional(),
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
    .input(z.object({ slug: z.string() })),
  getListingsSlugEdit: oc
    .route({
      method: 'GET',
      path: '/listings/{slug}/edit',
      tags: ['listings'],
      summary: 'Edit listing.',
      description: 'Edit listing.',
    })
    .input(z.object({ slug: z.string() })),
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
      z.object({
        slug: z.string(),
        description: z
          .string()
          .meta({
            description: 'User input description specifying what is flag-worthy about this listing',
          })
          .exactOptional(),
        reason: z
          .string()
          .meta({
            description:
              "Valid reasons: 'Sexuality/nudity', 'Hateful or inappropriate speech', 'Item not as described or potential fraud', 'Trademark infringement', 'Other'",
          }),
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
    .input(z.object({ slug: z.string() })),
  postListingsSlugReviews: oc
    .route({
      method: 'POST',
      path: '/listings/{slug}/reviews',
      tags: ['listings'],
      summary: 'Create a review for a listing',
      description: 'Create a review for a listing',
      successStatus: 201,
    })
    .input(z.object({ slug: z.string() })),
  getListingsSlugSimilarListings: oc
    .route({
      method: 'GET',
      path: '/listings/{slug}/similar_listings',
      tags: ['listings'],
      summary: 'Listing details',
      description: 'Listing details',
    })
    .input(z.object({ slug: z.string() })),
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
    .input(z.object({ address_id: z.string() })),
  deleteMyAddressesAddressId: oc
    .route({
      method: 'DELETE',
      path: '/my/addresses/{address_id}',
      tags: ['my'],
      summary: 'Delete an existing address in your address book',
      description: 'Delete an existing address in your address book',
      successStatus: 204,
    })
    .input(z.object({ address_id: z.string() })),
  getMyConversations: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(24)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ conversation_id: z.string(), body: z.string() })),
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
    .input(z.object({ id: z.string() })),
  putMyConversationsId: oc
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
    .input(z.object({ product_id: z.string() })),
  deleteMyCuratedSetProductProductId: oc
    .route({
      method: 'DELETE',
      path: '/my/curated_set/product/{product_id}',
      tags: ['my'],
      successStatus: 204,
    })
    .input(z.object({ product_id: z.string() })),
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
    .input(z.object({ category_uuids: z.string() })),
  getMyFollowsBrandsSlug: oc
    .route({
      method: 'GET',
      path: '/my/follows/brands/{slug}',
      tags: ['my'],
      summary: 'Follow status for a brand',
      description: 'Follow status for a brand',
    })
    .input(z.object({ slug: z.string() })),
  postMyFollowsBrandsSlug: oc
    .route({
      method: 'POST',
      path: '/my/follows/brands/{slug}',
      tags: ['my'],
      summary: 'Follow a brand',
      description: 'Follow a brand',
      successStatus: 201,
    })
    .input(z.object({ slug: z.string() })),
  deleteMyFollowsBrandsSlug: oc
    .route({
      method: 'DELETE',
      path: '/my/follows/brands/{slug}',
      tags: ['my'],
      summary: 'Unfollow a brand',
      description: 'Unfollow a brand',
      successStatus: 204,
    })
    .input(z.object({ slug: z.string() })),
  getMyFollowsCategoriesCategorySubcategory: oc
    .route({
      method: 'GET',
      path: '/my/follows/categories/{category}/{subcategory}',
      tags: ['my'],
      summary: 'Follow status for a subcategory',
      description: 'Follow status for a subcategory',
    })
    .input(z.object({ category: z.string(), subcategory: z.string() })),
  postMyFollowsCategoriesCategorySubcategory: oc
    .route({
      method: 'POST',
      path: '/my/follows/categories/{category}/{subcategory}',
      tags: ['my'],
      summary: 'Follow a subcategory',
      description: 'Follow a subcategory',
      successStatus: 201,
    })
    .input(z.object({ category: z.string(), subcategory: z.string() })),
  deleteMyFollowsCategoriesCategorySubcategory: oc
    .route({
      method: 'DELETE',
      path: '/my/follows/categories/{category}/{subcategory}',
      tags: ['my'],
      summary: 'Unfollow a subcategory',
      description: 'Unfollow a subcategory',
      successStatus: 204,
    })
    .input(z.object({ category: z.string(), subcategory: z.string() })),
  getMyFollowsCategoriesIdentifier: oc
    .route({
      method: 'GET',
      path: '/my/follows/categories/{identifier}',
      tags: ['my'],
      summary: 'Follow status for a category',
      description: 'Follow status for a category',
    })
    .input(z.object({ identifier: z.string() })),
  postMyFollowsCategoriesIdentifier: oc
    .route({
      method: 'POST',
      path: '/my/follows/categories/{identifier}',
      tags: ['my'],
      summary: 'Follow a category',
      description: 'Follow a category',
      successStatus: 201,
    })
    .input(z.object({ identifier: z.string() })),
  deleteMyFollowsCategoriesIdentifier: oc
    .route({
      method: 'DELETE',
      path: '/my/follows/categories/{identifier}',
      tags: ['my'],
      summary: 'Unfollow a category',
      description: 'Unfollow a category',
      successStatus: 204,
    })
    .input(z.object({ identifier: z.string() })),
  postMyFollowsCategoriesUuid: oc
    .route({
      method: 'POST',
      path: '/my/follows/categories/{uuid}',
      tags: ['my'],
      summary: 'Follow a category',
      description: 'Follow a category',
      successStatus: 201,
    })
    .input(z.object({ uuid: z.string() })),
  getMyFollowsCollectionsSlug: oc
    .route({
      method: 'GET',
      path: '/my/follows/collections/{slug}',
      tags: ['my'],
      summary: 'Follow status for a collection',
      description: 'Follow status for a collection',
    })
    .input(z.object({ slug: z.string() })),
  postMyFollowsCollectionsSlug: oc
    .route({
      method: 'POST',
      path: '/my/follows/collections/{slug}',
      tags: ['my'],
      summary: 'Follow a collection',
      description: 'Follow a collection',
      successStatus: 201,
    })
    .input(z.object({ slug: z.string() })),
  deleteMyFollowsCollectionsSlug: oc
    .route({
      method: 'DELETE',
      path: '/my/follows/collections/{slug}',
      tags: ['my'],
      summary: 'Unfollow a collection',
      description: 'Unfollow a collection',
      successStatus: 204,
    })
    .input(z.object({ slug: z.string() })),
  getMyFollowsHandpickedSlug: oc
    .route({
      method: 'GET',
      path: '/my/follows/handpicked/{slug}',
      tags: ['my'],
      summary: 'Follow status for a handpicked collection',
      description: 'Follow status for a handpicked collection',
    })
    .input(z.object({ slug: z.string() })),
  postMyFollowsHandpickedSlug: oc
    .route({
      method: 'POST',
      path: '/my/follows/handpicked/{slug}',
      tags: ['my'],
      summary: 'Follow a handpicked collection',
      description: 'Follow a handpicked collection',
      successStatus: 201,
    })
    .input(z.object({ slug: z.string() })),
  deleteMyFollowsHandpickedSlug: oc
    .route({
      method: 'DELETE',
      path: '/my/follows/handpicked/{slug}',
      tags: ['my'],
      summary: 'Unfollow a handpicked collection',
      description: 'Unfollow a handpicked collection',
      successStatus: 204,
    })
    .input(z.object({ slug: z.string() })),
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
    ),
  getMyFollowsShopsSlug: oc
    .route({
      method: 'GET',
      path: '/my/follows/shops/{slug}',
      tags: ['my'],
      summary: 'Follow status for a shop',
      description: 'Follow status for a shop',
    })
    .input(z.object({ slug: z.string() })),
  postMyFollowsShopsSlug: oc
    .route({
      method: 'POST',
      path: '/my/follows/shops/{slug}',
      tags: ['my'],
      summary: 'Follow a shop',
      description: 'Follow a shop',
      successStatus: 201,
    })
    .input(z.object({ slug: z.string() })),
  deleteMyFollowsShopsSlug: oc
    .route({
      method: 'DELETE',
      path: '/my/follows/shops/{slug}',
      tags: ['my'],
      summary: 'Unfollow a shop',
      description: 'Unfollow a shop',
      successStatus: 204,
    })
    .input(z.object({ slug: z.string() })),
  deleteMyFollowsFollowId: oc
    .route({
      method: 'DELETE',
      path: '/my/follows/{follow_id}',
      tags: ['my'],
      summary: 'Delete a follow',
      description: 'Delete a follow',
      successStatus: 204,
    })
    .input(z.object({ follow_id: z.string() })),
  postMyFollowsFollowIdAlert: oc
    .route({
      method: 'POST',
      path: '/my/follows/{follow_id}/alert',
      tags: ['my'],
      successStatus: 201,
    })
    .input(z.object({ follow_id: z.string() })),
  deleteMyFollowsFollowIdAlert: oc
    .route({
      method: 'DELETE',
      path: '/my/follows/{follow_id}/alert',
      tags: ['my'],
      successStatus: 204,
    })
    .input(z.object({ follow_id: z.string() })),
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        year_min: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        year_min: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(24)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
      z.object({
        slug: z.string(),
        reason: z
          .enum(['not_sold', 'reverb_sale'])
          .meta({
            description:
              'The reason this listing is being ended. Valid reasons: ["not_sold", "reverb_sale"].',
          }),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(24)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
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
    .input(z.object({ id: z.string() })),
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
      z.object({
        id: z.string(),
        message: z
          .string()
          .meta({ description: 'Message to include with accepted offer' })
          .exactOptional(),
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
    .input(z.object({ id: z.string() })),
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
    .input(z.object({ uuid: z.string() })),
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
    .input(z.object({ id: z.string() })),
  postMyOrdersBuyingIdMarkReceived: oc
    .route({
      method: 'POST',
      path: '/my/orders/buying/{id}/mark_received',
      tags: ['my'],
      summary: 'Marks an order as received by the buyer',
      description: 'Marks an order as received by the buyer',
      successStatus: 201,
    })
    .input(z.object({ id: z.string() })),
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
    .input(z.object({ buyer_id: z.string() })),
  getMyOrdersSellingByUuidUuid: oc
    .route({ method: 'GET', path: '/my/orders/selling/by_uuid/{uuid}', tags: ['my'] })
    .input(z.object({ uuid: z.string() })),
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
    .input(z.object({ id: z.string() })),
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
      z.object({
        id: z.string(),
        date: z.string().meta({ description: 'Date the item was picked up.' }).exactOptional(),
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
    .input(z.object({ order_id: z.string() })),
  getMyPaymentsSelling: oc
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
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(1)
          .exactOptional(),
        per_page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(24)
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        created_start_date: z.string().exactOptional(),
        created_end_date: z.string().exactOptional(),
        updated_start_date: z.string().exactOptional(),
        updated_end_date: z.string().exactOptional(),
        order_id: z.string().exactOptional(),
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
    .input(z.object({ id: z.string() })),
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
    .input(z.object({ id: z.string() })),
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
    .input(z.object({ id: z.string() })),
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
    .input(z.object({ id: z.string() })),
  deleteMyWishlistId: oc
    .route({
      method: 'DELETE',
      path: '/my/wishlist/{id}',
      tags: ['my'],
      summary: 'Remove a listing from your wishlist',
      description: 'Remove a listing from your wishlist',
      successStatus: 204,
    })
    .input(z.object({ id: z.string() })),
  getOrdersOrderIdFeedbackBuyer: oc
    .route({
      method: 'GET',
      path: '/orders/{order_id}/feedback/buyer',
      tags: ['orders'],
      summary: "Feedback details for an order's buyer",
      description: "Feedback details for an order's buyer",
    })
    .input(z.object({ order_id: z.string() })),
  postOrdersOrderIdFeedbackBuyer: oc
    .route({
      method: 'POST',
      path: '/orders/{order_id}/feedback/buyer',
      tags: ['orders'],
      summary: "Add feedback about an order's buyer",
      description: "Add feedback about an order's buyer",
      successStatus: 201,
    })
    .input(z.object({ order_id: z.string() })),
  getOrdersOrderIdFeedbackSeller: oc
    .route({
      method: 'GET',
      path: '/orders/{order_id}/feedback/seller',
      tags: ['orders'],
      summary: "Feedback details for an order's seller",
      description: "Feedback details for an order's seller",
    })
    .input(z.object({ order_id: z.string() })),
  postOrdersOrderIdFeedbackSeller: oc
    .route({
      method: 'POST',
      path: '/orders/{order_id}/feedback/seller',
      tags: ['orders'],
      summary: "Add feedback about an order's seller",
      description: "Add feedback about an order's seller",
      successStatus: 201,
    })
    .input(z.object({ order_id: z.string() })),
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
      z.object({
        id: z.string(),
        number_of_months: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(3)
          .exactOptional(),
        condition: z.string().default('used').exactOptional(),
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
    .input(z.object({ id: z.string() })),
  putProductsReviewsId: oc
    .route({
      method: 'PUT',
      path: '/products/reviews/{id}',
      tags: ['products'],
      summary: 'Update a review',
      description: 'Update a review',
    })
    .input(
      z.object({
        id: z.string(),
        body: z.string().meta({ description: 'Content of the review' }).exactOptional(),
        rating: z.int().meta({ description: 'Rating from 1 to 5' }).exactOptional(),
        title: z.string().meta({ description: 'Title for the review' }).exactOptional(),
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
    .input(z.object({ slug: z.string() })),
  postProductsSlugReviews: oc
    .route({
      method: 'POST',
      path: '/products/{slug}/reviews',
      tags: ['products'],
      summary: 'Create a review for a product',
      description: 'Create a review for a product',
      successStatus: 201,
    })
    .input(z.object({ slug: z.string() })),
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
    .input(z.object({ sale_id: z.string() })),
  deleteSalesSaleIdListings: oc
    .route({
      method: 'DELETE',
      path: '/sales/{sale_id}/listings',
      tags: ['sales'],
      summary: 'Remove a listing from a sale',
      description: 'Remove a listing from a sale',
      successStatus: 204,
    })
    .input(z.object({ sale_id: z.string() })),
  getSalesSlug: oc
    .route({ method: 'GET', path: '/sales/{slug}', tags: ['sales'] })
    .input(z.object({ slug: z.string() })),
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
      z.object({
        address: z
          .object({
            country_code: z.string().exactOptional(),
            extended_address: z.string().exactOptional(),
            locality: z.string().exactOptional(),
            name: z.string().exactOptional(),
            phone: z.string().exactOptional(),
            postal_code: z.string().exactOptional(),
            region: z.string().exactOptional(),
            street_address: z.string().exactOptional(),
          })
          .exactOptional(),
        currency: z.enum(['USD', 'CAD', 'EUR', 'GBP', 'AUD', 'JPY', 'NZD', 'MXN']).exactOptional(),
        description: z.string().exactOptional(),
        legal_country_code: z
          .enum([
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
          ])
          .exactOptional(),
        legal_country_code_confirmed: z.literal(true).exactOptional(),
        name: z.string().exactOptional(),
        payment_policy: z.string().exactOptional(),
        return_policy: z.string().exactOptional(),
        shipping_policy: z.string().exactOptional(),
        shop_type: z.enum(['individual', 'business']).exactOptional(),
        website: z.string().exactOptional(),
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
    .input(z.object({ id: z.string() })),
  getShopsShopIdShippingProfiles: oc
    .route({
      method: 'GET',
      path: '/shops/{shop_id}/shipping_profiles',
      tags: ['shops'],
      summary: 'List of shipping profiles for your shop',
      description: 'List of shipping profiles for your shop',
    })
    .input(z.object({ shop_id: z.string() })),
  getShopsSlug: oc
    .route({
      method: 'GET',
      path: '/shops/{slug}',
      tags: ['shops'],
      summary: 'Get details on a shop.',
      description: 'Get details on a shop.',
    })
    .input(z.object({ slug: z.string(), include_listing_count: z.stringbool().exactOptional() })),
  getShopsSlugFeedback: oc
    .route({
      method: 'GET',
      path: '/shops/{slug}/feedback',
      tags: ['shops'],
      summary: "Get seller's feedback",
      description: "Get seller's feedback",
    })
    .input(z.object({ slug: z.string() })),
  getShopsSlugFeedbackBuyer: oc
    .route({
      method: 'GET',
      path: '/shops/{slug}/feedback/buyer',
      tags: ['shops'],
      summary: "Get seller's feedback as a buyer",
      description: "Get seller's feedback as a buyer",
    })
    .input(z.object({ slug: z.string() })),
  getShopsSlugFeedbackSeller: oc
    .route({
      method: 'GET',
      path: '/shops/{slug}/feedback/seller',
      tags: ['shops'],
      summary: "Get seller's feedback as a seller",
      description: "Get seller's feedback as a seller",
    })
    .input(z.object({ slug: z.string() })),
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
    .input(z.object({ id: z.string() })),
  deleteWantsId: oc
    .route({
      method: 'DELETE',
      path: '/wants/{id}',
      tags: ['wants'],
      summary: 'Unmark an item wanted.',
      description: 'Unmark an item wanted.',
      successStatus: 204,
    })
    .input(z.object({ id: z.string() })),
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
      z.object({
        topic: z
          .enum([
            'listings/update',
            'listings/publish',
            'listings/bumps-ran-out',
            'orders/create',
            'orders/update',
            'payments/create',
            'payments/update',
            'app/uninstalled',
          ])
          .meta({
            description:
              'Valid values: listings/update, listings/publish, listings/bumps-ran-out, orders/create, orders/update, payments/create, payments/update, app/uninstalled',
          }),
        url: z.string(),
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
    .input(z.object({ id: z.string() })),
  deleteWebhooksRegistrationsId: oc
    .route({
      method: 'DELETE',
      path: '/webhooks/registrations/{id}',
      tags: ['webhooks'],
      summary: 'Remove a webhook',
      description: 'Remove a webhook',
      successStatus: 204,
    })
    .input(z.object({ id: z.string() })),
}
