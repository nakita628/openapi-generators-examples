import { os } from '@orpc/server'
import * as v from 'valibot'
import { DealersResponseSchema } from '../components'

export const getDealersCar = os
  .route({
    method: 'GET',
    path: '/dealers/car',
    tags: ['Dealer API'],
    summary: 'Find car dealers around',
    description: 'The dealers API returns a list of dealers around a given point and radius.',
    successDescription: 'List of dealers for the search',
  })
  .input(
    v.object({
      api_key: v.optional(v.string()),
      latitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      longitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      radius: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(7000),
        ),
      ),
      rows: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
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
      provider: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      facets: v.optional(v.string()),
      range_facets: v.optional(v.string()),
    }),
  )
  .output(DealersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDealersCarUk = os
  .route({
    method: 'GET',
    path: '/dealers/car/uk',
    tags: ['Dealer API'],
    summary: 'Find car dealers around',
    description: 'The dealers API returns a list of dealers around a given point and radius.',
    successDescription: 'List of dealers for the search',
  })
  .input(
    v.object({
      api_key: v.optional(v.string()),
      latitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      longitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      radius: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(7000),
        ),
      ),
      rows: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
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
      provider: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      facets: v.optional(v.string()),
      range_facets: v.optional(v.string()),
    }),
  )
  .output(DealersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDealersHeavyEquipment = os
  .route({
    method: 'GET',
    path: '/dealers/heavy-equipment',
    tags: ['Dealer API'],
    summary: 'Find car dealers around',
    description: 'The dealers API returns a list of dealers around a given point and radius.',
    successDescription: 'List of dealers for the search',
  })
  .input(
    v.object({
      api_key: v.optional(v.string()),
      latitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      longitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      radius: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(7000),
        ),
      ),
      rows: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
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
      provider: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      facets: v.optional(v.string()),
      range_facets: v.optional(v.string()),
    }),
  )
  .output(DealersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDealersMotorcycle = os
  .route({
    method: 'GET',
    path: '/dealers/motorcycle',
    tags: ['Dealer API'],
    summary: 'Find car dealers around',
    description: 'The dealers API returns a list of dealers around a given point and radius.',
    successDescription: 'List of dealers for the search',
  })
  .input(
    v.object({
      api_key: v.optional(v.string()),
      latitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      longitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      radius: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(7000),
        ),
      ),
      rows: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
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
      provider: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      facets: v.optional(v.string()),
      range_facets: v.optional(v.string()),
    }),
  )
  .output(DealersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDealersRv = os
  .route({
    method: 'GET',
    path: '/dealers/rv',
    tags: ['Dealer API'],
    summary: 'Find car dealers around',
    description: 'The dealers API returns a list of dealers around a given point and radius.',
    successDescription: 'List of dealers for the search',
  })
  .input(
    v.object({
      api_key: v.optional(v.string()),
      latitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      longitude: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
      ),
      radius: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 7000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(7000),
        ),
      ),
      rows: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
      ),
      start: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 0, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(0),
            ),
            '0',
          ),
          v.metadata({ default: 0 }),
        ),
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
      provider: v.optional(
        v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      ),
      facets: v.optional(v.string()),
      range_facets: v.optional(v.string()),
    }),
  )
  .output(DealersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
