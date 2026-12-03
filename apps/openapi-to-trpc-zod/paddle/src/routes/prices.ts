import { initTRPC, TRPCError } from '@trpc/server'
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

const t = initTRPC.create()

export const pricesRouter = t.router({
  getPrices: t.procedure
    .input(
      z.object({
        id: z.array(z.string()).exactOptional(),
        after: z.string().exactOptional(),
        per_page: z.int().max(200).default(50).exactOptional(),
        include: z.array(PriceListIncludeEnumSchema).exactOptional(),
        order_by: z.string().default('id[DESC]').exactOptional(),
        product_id: z.array(z.string()).exactOptional(),
        status: z.array(StatusQuerySchema).default(['active']).exactOptional(),
        recurring: z.boolean().exactOptional(),
        'billing_cycle.interval': DurationIntervalSchema.exactOptional(),
        'billing_cycle.frequency': z.int().min(1).exactOptional(),
        type: CatalogTypeQueryEnumSchema.exactOptional(),
      }),
    )
    .output(z.object({ data: z.array(PriceIncludesSchema), meta: PaginatedMetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrices: t.procedure
    .input(PriceCreateSchema)
    .output(z.object({ data: PriceSchema, meta: MetaSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricesPriceId: t.procedure
    .input(
      z.object({ include: z.array(PriceIncludeEnumSchema).exactOptional(), price_id: z.string() }),
    )
    .output(z.object({ data: PriceWithProductCollectionIncludesSchema, meta: MetaSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPricesPriceId: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
