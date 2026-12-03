import { initTRPC, TRPCError } from '@trpc/server'
import { Effect, Schema } from 'effect'
import {
  CreatedAtSchema,
  CurrencyCodeSchema,
  CustomDataSchema,
  DiscountCodeSchema,
  DiscountCreateSchema,
  DiscountGroupIdSchema,
  DiscountIdSchema,
  DiscountIncludeEnumSchema,
  DiscountIncludesSchema,
  DiscountModeQueryEnumSchema,
  DiscountModeSchema,
  DiscountRestrictToSchema,
  DiscountSchema,
  DiscountStatusQueryEnumSchema,
  DiscountStatusSchema,
  DiscountTypeSchema,
  ImportMetaSchema,
  MetaSchema,
  PaginatedMetaSchema,
  TimestampSchema,
  UpdatedAtSchema,
} from '../components'

const t = initTRPC.create()

export const discountsRouter = t.router({
  getDiscounts: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          id: Schema.optionalKey(Schema.Array(Schema.String)),
          after: Schema.optionalKey(Schema.String),
          per_page: Schema.Number.check(Schema.isInt(), Schema.isLessThanOrEqualTo(200)).pipe(
            Schema.withDecodingDefault(Effect.succeed(50)),
          ),
          include: Schema.optionalKey(Schema.Array(DiscountIncludeEnumSchema)),
          code: Schema.optionalKey(Schema.Array(Schema.String)),
          order_by: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('id[DESC]'))),
          status: Schema.Array(DiscountStatusQueryEnumSchema).pipe(
            Schema.withDecodingDefault(Effect.succeed(['active'])),
          ),
          mode: Schema.optionalKey(DiscountModeQueryEnumSchema),
          discount_group_id: Schema.optionalKey(Schema.Array(Schema.String)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(
        Schema.Struct({ data: Schema.Array(DiscountIncludesSchema), meta: PaginatedMetaSchema }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDiscounts: t.procedure
    .input(Schema.toStandardSchemaV1(DiscountCreateSchema))
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: DiscountSchema, meta: MetaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getDiscountsDiscountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          include: Schema.optionalKey(Schema.Array(DiscountIncludeEnumSchema)),
          discount_id: Schema.String.check(Schema.isPattern(/^dsc_[a-z\d]{26}$/)),
        }),
      ),
    )
    .output(
      Schema.toStandardSchemaV1(Schema.Struct({ data: DiscountIncludesSchema, meta: MetaSchema })),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchDiscountsDiscountId: t.procedure
    .input(
      Schema.toStandardSchemaV1(
        Schema.Struct({
          discount_id: Schema.String.check(Schema.isPattern(/^dsc_[a-z\d]{26}$/)),
          id: Schema.optionalKey(DiscountIdSchema.annotate({ readOnly: true })),
          status: Schema.optionalKey(DiscountStatusSchema),
          description: Schema.optionalKey(
            Schema.String.check(
              Schema.makeFilter((input) => [...input].length >= 1, {
                expected: 'a string of at least 1 character',
              }),
              Schema.makeFilter((input) => [...input].length <= 500, {
                expected: 'a string of at most 500 characters',
              }),
            ).annotate({
              description:
                'Short description for this discount for your reference. Not shown to customers.',
            }),
          ),
          enabled_for_checkout: Schema.Boolean.pipe(
            Schema.withDecodingDefault(Effect.succeed(true)),
          ).annotate({
            description:
              'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
          }),
          code: Schema.optionalKey(
            Schema.Union([DiscountCodeSchema, Schema.Null]).annotate({
              description:
                'Unique code that customers can use to redeem this discount at checkout. Not case-sensitive.',
            }),
          ),
          type: Schema.optionalKey(
            DiscountTypeSchema.annotate({
              description:
                'Type of discount. Determines how this discount impacts the checkout or transaction total.',
            }),
          ),
          mode: DiscountModeSchema.pipe(
            Schema.withDecodingDefault(Effect.succeed('standard')),
          ).annotate({
            description:
              'Discount mode. Standard discounts are considered part of your catalog and are shown in the Paddle dashboard.',
          }),
          amount: Schema.optionalKey(
            Schema.String.annotate({
              description:
                'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
            }),
          ),
          currency_code: Schema.optionalKey(
            Schema.Union([CurrencyCodeSchema, Schema.Null]).annotate({
              description:
                'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
            }),
          ),
          recur: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
            description:
              'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`).',
          }),
          maximum_recurring_intervals: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
            }),
          ),
          usage_limit: Schema.optionalKey(
            Schema.Union([Schema.Number.check(Schema.isInt()), Schema.Null]).annotate({
              description:
                "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
            }),
          ),
          restrict_to: Schema.optionalKey(
            Schema.Union([Schema.Array(DiscountRestrictToSchema), Schema.Null]).annotate({
              description:
                'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
            }),
          ),
          expires_at: Schema.optionalKey(
            Schema.Union([TimestampSchema, Schema.Null]).annotate({
              description:
                "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
            }),
          ),
          custom_data: Schema.optionalKey(
            Schema.Union([CustomDataSchema, Schema.Null]).annotate({
              description: 'Your own structured key-value data.',
            }),
          ),
          times_used: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({
              description:
                "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
              readOnly: true,
            }),
          ),
          created_at: Schema.optionalKey(CreatedAtSchema.annotate({ readOnly: true })),
          updated_at: Schema.optionalKey(UpdatedAtSchema.annotate({ readOnly: true })),
          discount_group_id: Schema.optionalKey(
            Schema.Union([DiscountGroupIdSchema, Schema.Null]).annotate({
              description:
                'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
            }),
          ),
          import_meta: Schema.optionalKey(
            Schema.Union([ImportMetaSchema, Schema.Null]).annotate({
              description:
                'Import information for this entity. `null` if this entity is not imported.',
            }),
          ),
        }),
      ),
    )
    .output(Schema.toStandardSchemaV1(Schema.Struct({ data: DiscountSchema, meta: MetaSchema })))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
