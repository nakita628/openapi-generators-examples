import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const pricesRouter = t.router({
  getPrices: t.procedure
    .input(
      v.object({
        id: v.optional(v.array(v.string())),
        after: v.optional(v.string()),
        per_page: v.optional(v.pipe(v.number(), v.integer(), v.maxValue(200)), 50),
        include: v.optional(v.array(PriceListIncludeEnumSchema)),
        order_by: v.optional(v.string(), 'id[DESC]'),
        product_id: v.optional(v.array(v.string())),
        status: v.optional(v.array(StatusQuerySchema), ['active']),
        recurring: v.optional(v.boolean()),
        'billing_cycle.interval': v.optional(DurationIntervalSchema),
        'billing_cycle.frequency': v.optional(v.pipe(v.number(), v.integer(), v.minValue(1))),
        type: v.optional(CatalogTypeQueryEnumSchema),
      }),
    )
    .output(v.object({ data: v.array(PriceIncludesSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrices: t.procedure
    .input(PriceCreateSchema)
    .output(v.object({ data: PriceSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricesPriceId: t.procedure
    .input(v.object({ include: v.optional(v.array(PriceIncludeEnumSchema)), price_id: v.string() }))
    .output(v.object({ data: PriceWithProductCollectionIncludesSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPricesPriceId: t.procedure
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
        type: v.optional(CatalogTypeSchema, 'standard'),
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
        tax_mode: v.optional(TaxModeSchema, 'account_setting'),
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
