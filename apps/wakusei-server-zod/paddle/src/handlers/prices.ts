import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      id: z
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
      after: z.string().exactOptional(),
      per_page: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().max(200),
        )
        .default(50)
        .exactOptional(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PriceListIncludeEnumSchema),
          ),
        )
        .exactOptional(),
      order_by: z.string().default('id[DESC]').exactOptional(),
      product_id: z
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
      status: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z
            .preprocess(
              (val) => (val === undefined || Array.isArray(val) ? val : [val]),
              z.array(StatusQuerySchema),
            )
            .default(['active']),
        )
        .exactOptional(),
      recurring: z.stringbool().exactOptional(),
      'billing_cycle.interval': DurationIntervalSchema.exactOptional(),
      'billing_cycle.frequency': z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int().min(1),
        )
        .exactOptional(),
      type: CatalogTypeQueryEnumSchema.exactOptional(),
    }),
  )
  .output(z.object({ data: z.array(PriceIncludesSchema), meta: PaginatedMetaSchema }))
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
  .output(z.object({ data: PriceSchema, meta: MetaSchema }))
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
    z.object({
      price_id: z.string(),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(PriceIncludeEnumSchema),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PriceWithProductCollectionIncludesSchema, meta: MetaSchema }))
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
    z.object({
      price_id: z.string(),
      description: z
        .string()
        .regex(/.*\S.*/)
        .min(2)
        .max(500)
        .meta({
          description:
            'Internal description for this price, not shown to customers. Typically notes for your team.',
        })
        .exactOptional(),
      type: CatalogTypeSchema.default('standard').exactOptional(),
      name: z.union([PriceNameSchema, z.null()]).exactOptional(),
      billing_cycle: z
        .union([DurationSchema, z.null()])
        .meta({
          description:
            'How often this price should be charged. `null` if price is non-recurring (one-time).',
        })
        .exactOptional(),
      trial_period: z
        .union([PriceTrialDurationUpdateSchema, z.null()])
        .meta({
          description:
            'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
        })
        .exactOptional(),
      tax_mode: TaxModeSchema.default('account_setting').exactOptional(),
      unit_price: MoneySchema.meta({
        description:
          'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
      }).exactOptional(),
      unit_price_overrides: z
        .array(UnitPriceOverrideSchema)
        .max(250)
        .meta({
          description:
            'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
        })
        .exactOptional(),
      quantity: PriceQuantitySchema.meta({
        description:
          'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
      }).exactOptional(),
      status: StatusSchema.exactOptional(),
      custom_data: z
        .union([CustomDataSchema, z.null()])
        .meta({ description: 'Your own structured key-value data.' })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: PriceSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
