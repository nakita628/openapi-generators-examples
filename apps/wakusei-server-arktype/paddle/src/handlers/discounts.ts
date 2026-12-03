import { os } from '@orpc/server'
import { type } from 'arktype'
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

export const getDiscounts = os
  .route({
    method: 'GET',
    path: '/discounts',
    tags: ['Discounts'],
    summary: 'List discounts',
    description:
      'Returns a paginated list of discounts. Use the query parameters to page through results.\n\nBy default, Paddle returns discounts that are `active`. Use the `status` query parameter to return discounts that are archived.',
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
          type(DiscountIncludeEnumSchema).array(),
        ),
      ),
      'code?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'order_by?': type('string'),
      'status?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(DiscountStatusQueryEnumSchema).array(),
        ),
      ),
      'mode?': DiscountModeQueryEnumSchema,
      'discount_group_id?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
    }),
  )
  .output(type({ data: type(DiscountIncludesSchema).array(), meta: PaginatedMetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDiscounts = os
  .route({
    method: 'POST',
    path: '/discounts',
    tags: ['Discounts'],
    summary: 'Create a discount',
    description:
      'Creates a new discount.\n\nIf successful, your response includes a copy of the new discount entity.',
    successStatus: 201,
    successDescription:
      'The request has succeeded and a new resource has been created as a result.',
  })
  .input(DiscountCreateSchema)
  .output(type({ data: DiscountSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDiscountsDiscountId = os
  .route({
    method: 'GET',
    path: '/discounts/{discount_id}',
    tags: ['Discounts'],
    summary: 'Get a discount',
    description: 'Returns a discount using its ID.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      discount_id: type('string').and(/^dsc_[a-z\d]{26}$/),
      'include?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(DiscountIncludeEnumSchema).array(),
        ),
      ),
    }),
  )
  .output(type({ data: DiscountIncludesSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const patchDiscountsDiscountId = os
  .route({
    method: 'PATCH',
    path: '/discounts/{discount_id}',
    tags: ['Discounts'],
    summary: 'Update a discount',
    description:
      'Updates a discount using its ID.\n\nIf successful, your response includes a copy of the updated discount entity.\n\nTo update a checkout recovery discount, configure your checkout recovery settings in the dashboard.',
    successDescription: 'The request has succeeded.',
  })
  .input(
    type({
      discount_id: type('string').and(/^dsc_[a-z\d]{26}$/),
      'id?': DiscountIdSchema,
      'status?': DiscountStatusSchema,
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 500 || ctx.mustBe('at most 500 characters'))
        .describe(
          'Short description for this discount for your reference. Not shown to customers.',
        ),
      'enabled_for_checkout?': type('boolean').describe(
        'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
      ),
      'code?': type(DiscountCodeSchema)
        .or('null')
        .describe(
          'Unique code that customers can use to redeem this discount at checkout. Not case-sensitive.',
        ),
      'type?': DiscountTypeSchema.describe(
        'Type of discount. Determines how this discount impacts the checkout or transaction total.',
      ),
      'mode?': DiscountModeSchema.describe(
        'Discount mode. Standard discounts are considered part of your catalog and are shown in the Paddle dashboard.',
      ),
      'amount?': type('string').describe(
        'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
      ),
      'currency_code?': type(CurrencyCodeSchema)
        .or('null')
        .describe(
          'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
        ),
      'recur?': type('boolean').describe(
        'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`).',
      ),
      'maximum_recurring_intervals?': type('number.integer | null').describe(
        "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
      ),
      'usage_limit?': type('number.integer | null').describe(
        "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
      ),
      'restrict_to?': type(type(DiscountRestrictToSchema).array())
        .or('null')
        .describe(
          'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
        ),
      'expires_at?': type(TimestampSchema)
        .or('null')
        .describe(
          "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
        ),
      'custom_data?': type(CustomDataSchema)
        .or('null')
        .describe('Your own structured key-value data.'),
      'times_used?': type('number.integer').describe(
        "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
      ),
      'created_at?': CreatedAtSchema,
      'updated_at?': UpdatedAtSchema,
      'discount_group_id?': type(DiscountGroupIdSchema)
        .or('null')
        .describe(
          'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
        ),
      'import_meta?': type(ImportMetaSchema)
        .or('null')
        .describe('Import information for this entity. `null` if this entity is not imported.'),
    }),
  )
  .output(type({ data: DiscountSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
