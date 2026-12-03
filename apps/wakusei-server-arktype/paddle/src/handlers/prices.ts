import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  CatalogTypeQueryEnumSchema,
  CatalogTypeSchema,
  CustomDataSchema,
  DurationIntervalSchema,
  DurationSchema,
  MetaSchema,
  MoneySchema,
  PaginatedMetaSchema,
  PriceCreateSchema,
  PriceIncludeEnumSchema,
  PriceIncludesSchema,
  PriceListIncludeEnumSchema,
  PriceNameSchema,
  PriceQuantitySchema,
  PriceSchema,
  PriceTrialDurationUpdateSchema,
  PriceWithProductCollectionIncludesSchema,
  StatusQuerySchema,
  StatusSchema,
  TaxModeSchema,
  UnitPriceOverrideSchema,
} from '../components'

export const getPrices = os
  .route({
    method: 'GET',
    path: '/prices',
    tags: ['Prices'],
    summary: 'List prices',
    description:
      'Returns a paginated list of prices. Use the query parameters to page through results.\n\nBy default, Paddle returns prices that are `active`. Use the `status` query parameter to return prices that are archived.\n\nUse the `include` parameter to include the related product entity in the response.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      'id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'after?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 200'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PriceListIncludeEnumSchema).array(),
        ),
      ),
      'order_by?': type('string'),
      'product_id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'status?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(StatusQuerySchema).array(),
        ),
      ),
      'recurring?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'billing_cycle.interval?': DurationIntervalSchema,
      'billing_cycle.frequency?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= 1'),
      'type?': CatalogTypeQueryEnumSchema,
    }),
  )
  .output(type({ data: type(PriceIncludesSchema).array(), meta: PaginatedMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postPrices = os
  .route({
    method: 'POST',
    path: '/prices',
    tags: ['Prices'],
    summary: 'Create a price',
    description:
      "Creates a new price.\n\nPrices describe how you charge for products. You must include a `product_id` in your request to relate this price to a product.\n\nIf you omit the `quantity` object, Paddle automatically sets a minimum of `1` and a maximum of `100` for you. This means the most units that a customer can buy is 100. Set a quantity if you'd like to offer a different amount.\n\nIf successful, your response includes a copy of the new price entity.",
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(PriceCreateSchema)
  .output(type({ data: PriceSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getPricesPriceId = os
  .route({
    method: 'GET',
    path: '/prices/{price_id}',
    tags: ['Prices'],
    summary: 'Get a price',
    description:
      'Returns a price using its ID.\n\nUse the `include` parameter to include the related product entity in the response.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      price_id: type('string'),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(PriceIncludeEnumSchema).array(),
        ),
      ),
    }),
  )
  .output(type({ data: PriceWithProductCollectionIncludesSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchPricesPriceId = os
  .route({
    method: 'PATCH',
    path: '/prices/{price_id}',
    tags: ['Prices'],
    summary: 'Update a price',
    description:
      'Updates a price using its ID.\n\nIf successful, your response includes a copy of the updated price entity.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      price_id: type('string'),
      'description?': type('string')
        .and(/.*\S.*/)
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'Internal description for this price, not shown to customers. Typically notes for your team.',
        ),
      'type?': CatalogTypeSchema,
      'name?': type(PriceNameSchema).or('null'),
      'billing_cycle?': type(DurationSchema)
        .or('null')
        .describe(
          'How often this price should be charged. `null` if price is non-recurring (one-time).',
        ),
      'trial_period?': type(PriceTrialDurationUpdateSchema)
        .or('null')
        .describe(
          'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
        ),
      'tax_mode?': TaxModeSchema,
      'unit_price?': MoneySchema.describe(
        'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
      ),
      'unit_price_overrides?': type(type(UnitPriceOverrideSchema).array())
        .and(type('unknown[] <= 250'))
        .describe(
          'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
        ),
      'quantity?': PriceQuantitySchema.describe(
        'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
      ),
      'status?': StatusSchema,
      'custom_data?': type(CustomDataSchema)
        .or('null')
        .describe('Your own structured key-value data.'),
    }),
  )
  .output(type({ data: PriceSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
