import { os } from '@orpc/server'
import * as z from 'zod'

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
        .meta({ description: 'Specifies if the listing is a bundle of multiple individual items' })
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
  .input(z.object({ id: z.string() }))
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
  .input(z.object({ listing_id: z.string() }))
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
  .input(z.object({ listing_id: z.string(), budget_type: z.string() }))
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
  .input(z.object({ listing_id: z.string(), body: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingsListingIdImages = os
  .route({
    method: 'GET',
    path: '/listings/{listing_id}/images',
    tags: ['listings'],
    summary: 'View the images associated with a particular listing',
    description: 'View the images associated with a particular listing',
  })
  .input(z.object({ listing_id: z.string() }))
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
  .input(z.object({ listing_id: z.string(), image_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingsListingIdSales = os
  .route({
    method: 'GET',
    path: '/listings/{listing_id}/sales',
    tags: ['listings'],
    summary: 'See all sales that include a listing.',
    description: 'See all sales that include a listing.',
  })
  .input(z.object({ listing_id: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingsSlug = os
  .route({
    method: 'GET',
    path: '/listings/{slug}',
    tags: ['listings'],
    summary: 'Listing details',
    description: 'Listing details',
  })
  .input(z.object({ slug: z.string() }))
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
        .meta({ description: 'Specifies if the listing is a bundle of multiple individual items' })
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
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingsSlugEdit = os
  .route({
    method: 'GET',
    path: '/listings/{slug}/edit',
    tags: ['listings'],
    summary: 'Edit listing.',
    description: 'Edit listing.',
  })
  .input(z.object({ slug: z.string() }))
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
  .input(z.object({ slug: z.string() }))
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
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getListingsSlugSimilarListings = os
  .route({
    method: 'GET',
    path: '/listings/{slug}/similar_listings',
    tags: ['listings'],
    summary: 'Listing details',
    description: 'Listing details',
  })
  .input(z.object({ slug: z.string() }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
