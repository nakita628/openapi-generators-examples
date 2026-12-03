import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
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
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          include: Schema.optionalKey(Schema.Array(PriceListIncludeEnumSchema)),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('id[DESC]'))),
          product_id: Schema.optionalKey(Schema.Array(Schema.String)),
          status: Schema.Array(StatusQuerySchema).pipe(
            Schema.withDecodingDefault(Effect.succeed(['active'])),
          ),
          recurring: Schema.optionalKey(Schema.Boolean),
          'billing_cycle.interval': Schema.optionalKey(DurationIntervalSchema),
          'billing_cycle.frequency': Schema.optionalKey(
            Schema.Number.check(Schema.isInt(), Schema.isGreaterThanOrEqualTo(1)),
          ),
          type: Schema.optionalKey(CatalogTypeQueryEnumSchema),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(PriceIncludesSchema), meta: PaginatedMetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPrices: t.procedure
    .input(Schema.toStandardSchemaV1(PriceCreateSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: PriceSchema, meta: MetaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPricesPriceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.Array(PriceIncludeEnumSchema)),
          price_id: Schema.String,
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: PriceWithProductCollectionIncludesSchema, meta: MetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchPricesPriceId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          price_id: Schema.String,
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/.*\S.*/),
              Schema.makeFilter((input) => [...input].length >= 2, {
                expected: 'a string of at least 2 characters',
              }),
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({
              description:
                'Internal description for this price, not shown to customers. Typically notes for your team.',
            }),
          ),
          type: CatalogTypeSchema.pipe(Schema.withDecodingDefault(Effect.succeed('standard'))),
          name: Schema.optionalKey(Schema.Union([PriceNameSchema, Schema.Null])),
          billing_cycle: Schema.optionalKey(
            Schema.Union([DurationSchema, Schema.Null]).annotate({
              description:
                'How often this price should be charged. `null` if price is non-recurring (one-time).',
            }),
          ),
          trial_period: Schema.optionalKey(
            Schema.Union([PriceTrialDurationUpdateSchema, Schema.Null]).annotate({
              description:
                'Trial period for the product related to this price. The billing cycle begins once the trial period is over. `null` for no trial period. Requires `billing_cycle`.',
            }),
          ),
          tax_mode: TaxModeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('account_setting')),
          ),
          unit_price: Schema.optionalKey(
            MoneySchema.annotate({
              description:
                'Base price. This price applies to all customers, except for customers located in countries where you have `unit_price_overrides`.',
            }),
          ),
          unit_price_overrides: Schema.optionalKey(
            Schema.Array(UnitPriceOverrideSchema)
              .check(Schema.isMaxLength(250))
              .annotate({
                description:
                  'List of unit price overrides. Use to override the base price with a custom price and currency for a country or group of countries.',
              }),
          ),
          quantity: Schema.optionalKey(
            PriceQuantitySchema.annotate({
              description:
                'Limits on how many times the related product can be purchased at this price. Useful for discount campaigns.',
            }),
          ),
          status: Schema.optionalKey(StatusSchema),
          custom_data: Schema.optionalKey(
            Schema.Union([CustomDataSchema, Schema.Null]).annotate({
              description: 'Your own structured key-value data.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: PriceSchema, meta: MetaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
