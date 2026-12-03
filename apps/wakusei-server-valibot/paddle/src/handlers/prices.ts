import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      id: v.optional(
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
      after: v.optional(v.string()),
      per_page: v.optional(
        v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', maximum: 200 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.maxValue(200),
            ),
            '50',
          ),
          v.metadata({ default: 50 }),
        ),
      ),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PriceListIncludeEnumSchema),
        ),
      ),
      order_by: v.optional(v.optional(v.string(), 'id[DESC]')),
      product_id: v.optional(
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
      status: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.optional(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(StatusQuerySchema),
            ),
            ['active'],
          ),
        ),
      ),
      recurring: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ),
      'billing_cycle.interval': v.optional(DurationIntervalSchema),
      'billing_cycle.frequency': v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
        ),
      ),
      type: v.optional(CatalogTypeQueryEnumSchema),
    }),
  )
  .output(v.object({ data: v.array(PriceIncludesSchema), meta: PaginatedMetaSchema }))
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
  .output(v.object({ data: PriceSchema, meta: MetaSchema }))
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
    v.object({
      price_id: v.string(),
      include: v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => {
            if (typeof input !== 'string') return input
            const text = input
            return text === '' ? [] : text.split(',')
          }),
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(PriceIncludeEnumSchema),
        ),
      ),
    }),
  )
  .output(v.object({ data: PriceWithProductCollectionIncludesSchema, meta: MetaSchema }))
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
    v.object({
      price_id: v.string(),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(2), v.maxCodePoints(500)),
          v.description(
            'Internal description for this price, not shown to customers. Typically notes for your team.',
          ),
        ),
      ),
      type: v.optional(v.optional(CatalogTypeSchema, 'standard')),
      name: v.optional(v.union([PriceNameSchema, v.null()])),
      billing_cycle: v.optional(
        v.pipe(
          v.union([DurationSchema, v.null()]),
          v.description(
            'How often this price should be charged. `null` if price is non-recurring (one-time).',
          ),
        ),
      ),
      trial_period: v.optional(
        v.pipe(
          v.union([PriceTrialDurationUpdateSchema, v.null()]),
          v.description(
            'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
          ),
        ),
      ),
      tax_mode: v.optional(v.optional(TaxModeSchema, 'account_setting')),
      unit_price: v.optional(
        v.pipe(
          MoneySchema,
          v.description(
            'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
          ),
        ),
      ),
      unit_price_overrides: v.optional(
        v.pipe(
          v.pipe(v.array(UnitPriceOverrideSchema), v.maxLength(250)),
          v.description(
            'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
          ),
        ),
      ),
      quantity: v.optional(
        v.pipe(
          PriceQuantitySchema,
          v.description(
            'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
          ),
        ),
      ),
      status: v.optional(StatusSchema),
      custom_data: v.optional(
        v.pipe(
          v.union([CustomDataSchema, v.null()]),
          v.description('Your own structured key-value data.'),
        ),
      ),
    }),
  )
  .output(v.object({ data: PriceSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
