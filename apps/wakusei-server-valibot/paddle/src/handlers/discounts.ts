import { os } from '@orpc/server'
import * as v from 'valibot'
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
          v.array(DiscountIncludeEnumSchema),
        ),
      ),
      code: v.optional(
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
      order_by: v.optional(v.optional(v.string(), 'id[DESC]')),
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
              v.array(DiscountStatusQueryEnumSchema),
            ),
            ['active'],
          ),
        ),
      ),
      mode: v.optional(DiscountModeQueryEnumSchema),
      discount_group_id: v.optional(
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
    }),
  )
  .output(v.object({ data: v.array(DiscountIncludesSchema), meta: PaginatedMetaSchema }))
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
  .output(v.object({ data: DiscountSchema, meta: MetaSchema }))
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
    v.object({
      discount_id: v.pipe(v.string(), v.regex(/^dsc_[a-z\d]{26}$/)),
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
          v.array(DiscountIncludeEnumSchema),
        ),
      ),
    }),
  )
  .output(v.object({ data: DiscountIncludesSchema, meta: MetaSchema }))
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
    v.object({
      discount_id: v.pipe(v.string(), v.regex(/^dsc_[a-z\d]{26}$/)),
      id: v.optional(v.pipe(DiscountIdSchema, v.metadata({ readOnly: true }))),
      status: v.optional(DiscountStatusSchema),
      description: v.optional(
        v.pipe(
          v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(500)),
          v.description(
            'Short description for this discount for your reference. Not shown to customers.',
          ),
        ),
      ),
      enabled_for_checkout: v.optional(
        v.pipe(
          v.optional(v.boolean(), true),
          v.description(
            'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
          ),
        ),
      ),
      code: v.optional(
        v.pipe(
          v.union([DiscountCodeSchema, v.null()]),
          v.description(
            'Unique code that customers can use to redeem this discount at checkout. Not case-sensitive.',
          ),
        ),
      ),
      type: v.optional(
        v.pipe(
          DiscountTypeSchema,
          v.description(
            'Type of discount. Determines how this discount impacts the checkout or transaction total.',
          ),
        ),
      ),
      mode: v.optional(
        v.pipe(
          v.optional(DiscountModeSchema, 'standard'),
          v.description(
            'Discount mode. Standard discounts are considered part of your catalog and are shown in the Paddle dashboard.',
          ),
        ),
      ),
      amount: v.optional(
        v.pipe(
          v.string(),
          v.description(
            'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
          ),
        ),
      ),
      currency_code: v.optional(
        v.pipe(
          v.union([CurrencyCodeSchema, v.null()]),
          v.description(
            'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
          ),
        ),
      ),
      recur: v.optional(
        v.pipe(
          v.optional(v.boolean(), false),
          v.description(
            'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`).',
          ),
        ),
      ),
      maximum_recurring_intervals: v.optional(
        v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.null()]),
          v.description(
            "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
          ),
        ),
      ),
      usage_limit: v.optional(
        v.pipe(
          v.union([v.pipe(v.number(), v.integer()), v.null()]),
          v.description(
            "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
          ),
        ),
      ),
      restrict_to: v.optional(
        v.pipe(
          v.union([v.array(DiscountRestrictToSchema), v.null()]),
          v.description(
            'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
          ),
        ),
      ),
      expires_at: v.optional(
        v.pipe(
          v.union([TimestampSchema, v.null()]),
          v.description(
            "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
          ),
        ),
      ),
      custom_data: v.optional(
        v.pipe(
          v.union([CustomDataSchema, v.null()]),
          v.description('Your own structured key-value data.'),
        ),
      ),
      times_used: v.optional(
        v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description(
            "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
          ),
          v.metadata({ readOnly: true }),
        ),
      ),
      created_at: v.optional(v.pipe(CreatedAtSchema, v.metadata({ readOnly: true }))),
      updated_at: v.optional(v.pipe(UpdatedAtSchema, v.metadata({ readOnly: true }))),
      discount_group_id: v.optional(
        v.pipe(
          v.union([DiscountGroupIdSchema, v.null()]),
          v.description(
            'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
          ),
        ),
      ),
      import_meta: v.optional(
        v.pipe(
          v.union([ImportMetaSchema, v.null()]),
          v.description(
            'Import information for this entity. `null` if this entity is not imported.',
          ),
        ),
      ),
    }),
  )
  .output(v.object({ data: DiscountSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
