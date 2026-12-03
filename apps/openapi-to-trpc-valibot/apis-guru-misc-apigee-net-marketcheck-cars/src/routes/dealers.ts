import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { DealersResponseSchema } from '../components'

const t = initTRPC.create()

export const dealersRouter = t.router({
  getDealersCar: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        latitude: v.optional(v.number()),
        longitude: v.optional(v.number()),
        radius: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(7000),
          ),
        ),
        rows: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          10,
        ),
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          0,
        ),
        country: v.optional(
          v.picklist([
            'US',
            'CA',
            'us',
            'ca',
            'uk',
            'england',
            'scotland',
            'northan ireland',
            'wales',
          ]),
        ),
        dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
        city: v.optional(v.string()),
        state: v.optional(v.string()),
        listing_count_range: v.optional(v.string()),
        inventory_url: v.optional(v.string()),
        zip: v.optional(v.string()),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
        provider: v.optional(v.boolean(), false),
        facets: v.optional(v.string()),
        range_facets: v.optional(v.string()),
      }),
    )
    .output(DealersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealersCarUk: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        latitude: v.optional(v.number()),
        longitude: v.optional(v.number()),
        radius: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(7000),
          ),
        ),
        rows: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          10,
        ),
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          0,
        ),
        country: v.optional(
          v.picklist([
            'US',
            'CA',
            'us',
            'ca',
            'uk',
            'england',
            'scotland',
            'northan ireland',
            'wales',
          ]),
        ),
        dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
        city: v.optional(v.string()),
        county: v.optional(v.string()),
        listing_count_range: v.optional(v.string()),
        inventory_url: v.optional(v.string()),
        postal_code: v.optional(v.string()),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
        provider: v.optional(v.boolean(), false),
        facets: v.optional(v.string()),
        range_facets: v.optional(v.string()),
      }),
    )
    .output(DealersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealersHeavyEquipment: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        latitude: v.optional(v.number()),
        longitude: v.optional(v.number()),
        radius: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(7000),
          ),
        ),
        rows: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          10,
        ),
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          0,
        ),
        country: v.optional(
          v.picklist([
            'US',
            'CA',
            'us',
            'ca',
            'uk',
            'england',
            'scotland',
            'northan ireland',
            'wales',
          ]),
        ),
        dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
        city: v.optional(v.string()),
        state: v.optional(v.string()),
        listing_count_range: v.optional(v.string()),
        inventory_url: v.optional(v.string()),
        zip: v.optional(v.string()),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
        provider: v.optional(v.boolean(), false),
        facets: v.optional(v.string()),
        range_facets: v.optional(v.string()),
      }),
    )
    .output(DealersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealersMotorcycle: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        latitude: v.optional(v.number()),
        longitude: v.optional(v.number()),
        radius: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(7000),
          ),
        ),
        rows: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          10,
        ),
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          0,
        ),
        country: v.optional(
          v.picklist([
            'US',
            'CA',
            'us',
            'ca',
            'uk',
            'england',
            'scotland',
            'northan ireland',
            'wales',
          ]),
        ),
        dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
        city: v.optional(v.string()),
        state: v.optional(v.string()),
        listing_count_range: v.optional(v.string()),
        inventory_url: v.optional(v.string()),
        zip: v.optional(v.string()),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
        provider: v.optional(v.boolean(), false),
        facets: v.optional(v.string()),
        range_facets: v.optional(v.string()),
      }),
    )
    .output(DealersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDealersRv: t.procedure
    .input(
      v.object({
        api_key: v.optional(v.string()),
        latitude: v.optional(v.number()),
        longitude: v.optional(v.number()),
        radius: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
            v.maxValue(7000),
          ),
        ),
        rows: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          10,
        ),
        start: v.optional(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(0),
          ),
          0,
        ),
        country: v.optional(
          v.picklist([
            'US',
            'CA',
            'us',
            'ca',
            'uk',
            'england',
            'scotland',
            'northan ireland',
            'wales',
          ]),
        ),
        dealer_type: v.optional(v.picklist(['franchise', 'independent'])),
        city: v.optional(v.string()),
        state: v.optional(v.string()),
        listing_count_range: v.optional(v.string()),
        inventory_url: v.optional(v.string()),
        zip: v.optional(v.string()),
        sort_by: v.optional(v.string()),
        sort_order: v.optional(v.picklist(['asc', 'desc', 'ASC', 'DESC'])),
        provider: v.optional(v.boolean(), false),
        facets: v.optional(v.string()),
        range_facets: v.optional(v.string()),
      }),
    )
    .output(DealersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
