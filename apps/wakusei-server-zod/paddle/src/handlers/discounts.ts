import { os } from '@orpc/server'
import * as z from 'zod'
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
            z.array(DiscountIncludeEnumSchema),
          ),
        )
        .exactOptional(),
      code: z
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
      order_by: z.string().default('id[DESC]').exactOptional(),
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
              z.array(DiscountStatusQueryEnumSchema),
            )
            .default(['active']),
        )
        .exactOptional(),
      mode: DiscountModeQueryEnumSchema.exactOptional(),
      discount_group_id: z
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
    }),
  )
  .output(z.object({ data: z.array(DiscountIncludesSchema), meta: PaginatedMetaSchema }))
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
  .output(z.object({ data: DiscountSchema, meta: MetaSchema }))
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
    z.object({
      discount_id: z.string().regex(/^dsc_[a-z\d]{26}$/),
      include: z
        .preprocess(
          (val) => {
            if (typeof val !== 'string') return val
            const text = val
            return text === '' ? [] : text.split(',')
          },
          z.preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(DiscountIncludeEnumSchema),
          ),
        )
        .exactOptional(),
    }),
  )
  .output(z.object({ data: DiscountIncludesSchema, meta: MetaSchema }))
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
    z.object({
      discount_id: z.string().regex(/^dsc_[a-z\d]{26}$/),
      id: DiscountIdSchema.meta({ readOnly: true }).exactOptional(),
      status: DiscountStatusSchema.exactOptional(),
      description: z
        .string()
        .min(1)
        .max(500)
        .meta({
          description:
            'Short description for this discount for your reference. Not shown to customers.',
        })
        .exactOptional(),
      enabled_for_checkout: z
        .boolean()
        .default(true)
        .meta({
          description:
            'Whether this discount can be redeemed by customers at checkout (`true`) or not (`false`).',
        })
        .exactOptional(),
      code: z
        .union([DiscountCodeSchema, z.null()])
        .meta({
          description:
            'Unique code that customers can use to redeem this discount at checkout. Not case-sensitive.',
        })
        .exactOptional(),
      type: DiscountTypeSchema.meta({
        description:
          'Type of discount. Determines how this discount impacts the checkout or transaction total.',
      }).exactOptional(),
      mode: DiscountModeSchema.default('standard')
        .meta({
          description:
            'Discount mode. Standard discounts are considered part of your catalog and are shown in the Paddle dashboard.',
        })
        .exactOptional(),
      amount: z
        .string()
        .meta({
          description:
            'Amount to discount by. For `percentage` discounts, must be an amount between `0.01` and `100`. For `flat` and `flat_per_seat` discounts, amount in the lowest denomination for a currency.',
        })
        .exactOptional(),
      currency_code: z
        .union([CurrencyCodeSchema, z.null()])
        .meta({
          description:
            'Supported three-letter ISO 4217 currency code. Required where discount type is `flat` or `flat_per_seat`.',
        })
        .exactOptional(),
      recur: z
        .boolean()
        .default(false)
        .meta({
          description:
            'Whether this discount applies for multiple subscription billing periods (`true`) or not (`false`).',
        })
        .exactOptional(),
      maximum_recurring_intervals: z
        .union([z.int(), z.null()])
        .meta({
          description:
            "Number of subscription billing periods that this discount recurs for. Requires `recur`. `null` if this discount recurs forever.\n\nSubscription renewals, midcycle changes, and one-time charges billed to a subscription aren't considered a redemption. `times_used` is not incremented in these cases.",
        })
        .exactOptional(),
      usage_limit: z
        .union([z.int(), z.null()])
        .meta({
          description:
            "Maximum number of times this discount can be redeemed. This is an overall limit for this discount, rather than a per-customer limit. `null` if this discount can be redeemed an unlimited amount of times.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or the initial application against a subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nPaddle checks this limit when a discount is applied to a checkout or transaction, comparing it against `times_used` at that moment. As `times_used` only increments when a transaction completes, checkouts that are open at the same time can each pass this check, so in some cases a discount may be redeemed more times than this limit allows.",
        })
        .exactOptional(),
      restrict_to: z
        .union([z.array(DiscountRestrictToSchema), z.null()])
        .meta({
          description:
            'Product or price IDs that this discount is for. When including a product ID, all prices for that product can be discounted. `null` if this discount applies to all products and prices.',
        })
        .exactOptional(),
      expires_at: z
        .union([TimestampSchema, z.null()])
        .meta({
          description:
            "RFC 3339 datetime string of when this discount expires. Discount can no longer be redeemed after this date has elapsed. `null` if this discount can be redeemed forever.\n\nExpired discounts can't be redeemed against transactions or checkouts, but can be applied when updating subscriptions.",
        })
        .exactOptional(),
      custom_data: z
        .union([CustomDataSchema, z.null()])
        .meta({ description: 'Your own structured key-value data.' })
        .exactOptional(),
      times_used: z
        .int()
        .meta({
          description:
            "How many times this discount has been redeemed. Automatically incremented by Paddle.\n\nPaddle counts a usage as a redemption on a checkout, transaction, or subscription. Transactions created for subscription renewals, midcycle changes, and one-time charges aren't considered a redemption.\n\nIncremented when a transaction completes, rather than when a discount is applied to a checkout. See `usage_limit` for how this affects enforcement of the limit.",
          readOnly: true,
        })
        .exactOptional(),
      created_at: CreatedAtSchema.meta({ readOnly: true }).exactOptional(),
      updated_at: UpdatedAtSchema.meta({ readOnly: true }).exactOptional(),
      discount_group_id: z
        .union([DiscountGroupIdSchema, z.null()])
        .meta({
          description:
            'Paddle ID for the discount group related to this discount, prefixed with `dsg_`. `null` if not in a discount group.',
        })
        .exactOptional(),
      import_meta: z
        .union([ImportMetaSchema, z.null()])
        .meta({
          description: 'Import information for this entity. `null` if this entity is not imported.',
        })
        .exactOptional(),
    }),
  )
  .output(z.object({ data: DiscountSchema, meta: MetaSchema }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
