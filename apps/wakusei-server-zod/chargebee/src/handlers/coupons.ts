import { os } from '@orpc/server'
import * as z from 'zod'
import { CouponSchema } from '../components'

export const getCoupons = os
  .route({
    method: 'GET',
    path: '/coupons',
    tags: ['coupons'],
    summary: 'List coupons',
    description:
      'List all the available coupons that are created for a specific promotion or offers. You can find list of coupon codes that are currently active, expired, archived or deleted.\n',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32().min(1).max(100),
        )
        .default(10)
        .meta({ examples: [null] })
        .exactOptional(),
      offset: z
        .string()
        .max(1000)
        .meta({ examples: [null] })
        .exactOptional(),
      id: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              is_not: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              starts_with: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              in: z
                .string()
                .regex(/^\[(.*)(,.*)*\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
              not_in: z
                .string()
                .regex(/^\[(.*)(,.*)*\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['OFF2008'], deprecated: false }),
        )
        .exactOptional(),
      name: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              is_not: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              starts_with: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              in: z
                .string()
                .regex(/^\[(.*)(,.*)*\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
              not_in: z
                .string()
                .regex(/^\[(.*)(,.*)*\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['Offer 10'], deprecated: false }),
        )
        .exactOptional(),
      discount_type: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .enum(['fixed_amount', 'percentage', 'offer_quantity'])
                .meta({
                  description:
                    '* `fixed_amount` - The specified amount will be deducted.\n* `percentage` - The specified percentage will be deducted.\n* `offer_quantity` - The specified units will be offered without any deduction.',
                  examples: [null],
                })
                .exactOptional(),
              is_not: z
                .enum(['fixed_amount', 'percentage', 'offer_quantity'])
                .meta({
                  description:
                    '* `fixed_amount` - The specified amount will be deducted.\n* `percentage` - The specified percentage will be deducted.\n* `offer_quantity` - The specified units will be offered without any deduction.',
                  examples: [null],
                })
                .exactOptional(),
              in: z
                .enum(['fixed_amount', 'percentage', 'offer_quantity'])
                .meta({
                  description:
                    '* `fixed_amount` - The specified amount will be deducted.\n* `percentage` - The specified percentage will be deducted.\n* `offer_quantity` - The specified units will be offered without any deduction.',
                  examples: [null],
                })
                .exactOptional(),
              not_in: z
                .enum(['fixed_amount', 'percentage', 'offer_quantity'])
                .meta({
                  description:
                    '* `fixed_amount` - The specified amount will be deducted.\n* `percentage` - The specified percentage will be deducted.\n* `offer_quantity` - The specified units will be offered without any deduction.',
                  examples: [null],
                })
                .exactOptional(),
            })
            .meta({ examples: ['fixed_amount'], deprecated: false }),
        )
        .exactOptional(),
      duration_type: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .enum(['one_time', 'forever', 'limited_period'])
                .meta({
                  description:
                    '* `one_time` - The coupon stays attached to the subscription till it is applied on an invoice **once**. It is removed after that from the subscription.\n* `forever` - The coupon is attached to the subscription and applied on the invoices until explicitly removed.\n* `limited_period` - The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period` and `period_unit`.\n',
                  examples: [null],
                })
                .exactOptional(),
              is_not: z
                .enum(['one_time', 'forever', 'limited_period'])
                .meta({
                  description:
                    '* `one_time` - The coupon stays attached to the subscription till it is applied on an invoice **once**. It is removed after that from the subscription.\n* `forever` - The coupon is attached to the subscription and applied on the invoices until explicitly removed.\n* `limited_period` - The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period` and `period_unit`.\n',
                  examples: [null],
                })
                .exactOptional(),
              in: z
                .enum(['one_time', 'forever', 'limited_period'])
                .meta({
                  description:
                    '* `one_time` - The coupon stays attached to the subscription till it is applied on an invoice **once**. It is removed after that from the subscription.\n* `forever` - The coupon is attached to the subscription and applied on the invoices until explicitly removed.\n* `limited_period` - The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period` and `period_unit`.\n',
                  examples: [null],
                })
                .exactOptional(),
              not_in: z
                .enum(['one_time', 'forever', 'limited_period'])
                .meta({
                  description:
                    '* `one_time` - The coupon stays attached to the subscription till it is applied on an invoice **once**. It is removed after that from the subscription.\n* `forever` - The coupon is attached to the subscription and applied on the invoices until explicitly removed.\n* `limited_period` - The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period` and `period_unit`.\n',
                  examples: [null],
                })
                .exactOptional(),
            })
            .meta({ examples: ['forever'], deprecated: false }),
        )
        .exactOptional(),
      status: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .enum(['active', 'expired', 'archived', 'deleted', 'future'])
                .meta({
                  description:
                    '* `active` - Can be applied to a subscription.\n* `expired` - Cannot be applied to a subscription. A coupon may expire due to exceeding [max_redemptions](/docs/api/coupons?#coupon_max_redemptions) or [valid_till](/docs/api/coupons?#coupon_valid_till) date is past. Existing associations remain unaffected.\n* `archived` - Cannot be applied to a subscription. Existing associations remain unaffected.\n* `deleted` - Indicates the coupon has been deleted.\n* `future` - The coupon is scheduled to start at a future date and cannot be applied to a subscription. From the valid_from date, the status changes to active.\n',
                  examples: [null],
                })
                .exactOptional(),
              is_not: z
                .enum(['active', 'expired', 'archived', 'deleted', 'future'])
                .meta({
                  description:
                    '* `active` - Can be applied to a subscription.\n* `expired` - Cannot be applied to a subscription. A coupon may expire due to exceeding [max_redemptions](/docs/api/coupons?#coupon_max_redemptions) or [valid_till](/docs/api/coupons?#coupon_valid_till) date is past. Existing associations remain unaffected.\n* `archived` - Cannot be applied to a subscription. Existing associations remain unaffected.\n* `deleted` - Indicates the coupon has been deleted.\n* `future` - The coupon is scheduled to start at a future date and cannot be applied to a subscription. From the valid_from date, the status changes to active.\n',
                  examples: [null],
                })
                .exactOptional(),
              in: z
                .enum(['active', 'expired', 'archived', 'deleted', 'future'])
                .meta({
                  description:
                    '* `active` - Can be applied to a subscription.\n* `expired` - Cannot be applied to a subscription. A coupon may expire due to exceeding [max_redemptions](/docs/api/coupons?#coupon_max_redemptions) or [valid_till](/docs/api/coupons?#coupon_valid_till) date is past. Existing associations remain unaffected.\n* `archived` - Cannot be applied to a subscription. Existing associations remain unaffected.\n* `deleted` - Indicates the coupon has been deleted.\n* `future` - The coupon is scheduled to start at a future date and cannot be applied to a subscription. From the valid_from date, the status changes to active.\n',
                  examples: [null],
                })
                .exactOptional(),
              not_in: z
                .enum(['active', 'expired', 'archived', 'deleted', 'future'])
                .meta({
                  description:
                    '* `active` - Can be applied to a subscription.\n* `expired` - Cannot be applied to a subscription. A coupon may expire due to exceeding [max_redemptions](/docs/api/coupons?#coupon_max_redemptions) or [valid_till](/docs/api/coupons?#coupon_valid_till) date is past. Existing associations remain unaffected.\n* `archived` - Cannot be applied to a subscription. Existing associations remain unaffected.\n* `deleted` - Indicates the coupon has been deleted.\n* `future` - The coupon is scheduled to start at a future date and cannot be applied to a subscription. From the valid_from date, the status changes to active.\n',
                  examples: [null],
                })
                .exactOptional(),
            })
            .meta({ examples: ['active'], deprecated: false }),
        )
        .exactOptional(),
      apply_on: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .enum(['invoice_amount', 'each_specified_item'])
                .meta({
                  description:
                    '* `invoice_amount` - The coupon is applied to the invoice `sub_total`.\n* `specified_items_total` - **(Deprecated)** Discount will be applied to the total of plan and addon items specified.\n* `each_specified_item` -\n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the item price specified by `item_price_id`.  \n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the plan or addon specified by `plan_ids` and `addon_ids`.\n* `each_unit_of_specified_items` - **(Deprecated)** Discount will be applied to each unit of plan and addon items specified.\n',
                  examples: [null],
                })
                .exactOptional(),
              is_not: z
                .enum(['invoice_amount', 'each_specified_item'])
                .meta({
                  description:
                    '* `invoice_amount` - The coupon is applied to the invoice `sub_total`.\n* `specified_items_total` - **(Deprecated)** Discount will be applied to the total of plan and addon items specified.\n* `each_specified_item` -\n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the item price specified by `item_price_id`.  \n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the plan or addon specified by `plan_ids` and `addon_ids`.\n* `each_unit_of_specified_items` - **(Deprecated)** Discount will be applied to each unit of plan and addon items specified.\n',
                  examples: [null],
                })
                .exactOptional(),
              in: z
                .enum(['invoice_amount', 'each_specified_item'])
                .meta({
                  description:
                    '* `invoice_amount` - The coupon is applied to the invoice `sub_total`.\n* `specified_items_total` - **(Deprecated)** Discount will be applied to the total of plan and addon items specified.\n* `each_specified_item` -\n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the item price specified by `item_price_id`.  \n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the plan or addon specified by `plan_ids` and `addon_ids`.\n* `each_unit_of_specified_items` - **(Deprecated)** Discount will be applied to each unit of plan and addon items specified.\n',
                  examples: [null],
                })
                .exactOptional(),
              not_in: z
                .enum(['invoice_amount', 'each_specified_item'])
                .meta({
                  description:
                    '* `invoice_amount` - The coupon is applied to the invoice `sub_total`.\n* `specified_items_total` - **(Deprecated)** Discount will be applied to the total of plan and addon items specified.\n* `each_specified_item` -\n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the item price specified by `item_price_id`.  \n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the plan or addon specified by `plan_ids` and `addon_ids`.\n* `each_unit_of_specified_items` - **(Deprecated)** Discount will be applied to each unit of plan and addon items specified.\n',
                  examples: [null],
                })
                .exactOptional(),
            })
            .meta({ examples: ['invoice_amount'], deprecated: false }),
        )
        .exactOptional(),
      created_at: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              after: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              before: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              on: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              between: z
                .string()
                .regex(/^\[\d{10},\d{10}\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['145222875'], deprecated: false }),
        )
        .exactOptional(),
      updated_at: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              after: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              before: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              on: z
                .string()
                .regex(/^\d{10}$/)
                .meta({ examples: [null] })
                .exactOptional(),
              between: z
                .string()
                .regex(/^\[\d{10},\d{10}\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['1243545465'], deprecated: false }),
        )
        .exactOptional(),
      sort_by: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .looseObject({
              asc: z
                .literal('created_at')
                .meta({ examples: [null] })
                .exactOptional(),
              desc: z
                .literal('created_at')
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: [null] }),
        )
        .exactOptional(),
      currency_code: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              is_not: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              starts_with: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              in: z
                .string()
                .regex(/^\[(.*)(,.*)*\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
              not_in: z
                .string()
                .regex(/^\[(.*)(,.*)*\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['USD'], deprecated: false }),
        )
        .exactOptional(),
      applicable_item_price_ids: z
        .preprocess(
          (val) => {
            if (typeof val !== 'object' || val === null || Array.isArray(val)) return val
            const out = Object.entries(val).reduce<{ [k: string]: unknown }>(
              (acc, [key, value]) => {
                const name = /^[^[\]]+\[([^\]]+)\]$/u.exec(key)?.[1]
                return name === undefined ? acc : { ...acc, [name]: value }
              },
              {},
            )
            return Object.keys(out).length > 0 ? out : val
          },
          z
            .object({
              is: z
                .string()
                .min(1)
                .meta({ examples: [null] })
                .exactOptional(),
              in: z
                .string()
                .regex(/^\[(.*)(,.*)*\]$/)
                .meta({ examples: [null] })
                .exactOptional(),
            })
            .meta({ examples: ['day-pass-USD'], deprecated: false }),
        )
        .exactOptional(),
    }),
  )
  .output(
    z
      .object({
        list: z
          .array(
            z
              .object({
                coupon: CouponSchema.meta({ description: 'Resource object representing coupon' }),
              })
              .meta({ examples: [null] }),
          )
          .meta({ examples: [null] }),
        next_offset: z
          .string()
          .max(1000)
          .meta({
            description:
              'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
            examples: [null],
          })
          .exactOptional(),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCouponsCouponIdUpdateForItems = os
  .route({
    method: 'POST',
    path: '/coupons/{coupon-id}/update_for_items',
    tags: ['coupons'],
    summary: 'Update a coupon for items',
    description: 'This API updates a coupon that is created for a specific promotion or offers.\n',
  })
  .input(z.object({ 'coupon-id': z.string() }))
  .output(
    z
      .object({
        coupon: CouponSchema.meta({ description: 'Resource object representing coupon\n' }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCouponsCouponIdUnarchive = os
  .route({
    method: 'POST',
    path: '/coupons/{coupon-id}/unarchive',
    tags: ['coupons'],
    summary: 'Unarchive a coupon',
    description: 'This API unarchives a specific coupon using the coupon ID.\n',
  })
  .input(z.object({ 'coupon-id': z.string() }))
  .output(
    z
      .object({
        coupon: CouponSchema.meta({ description: 'Resource object representing coupon\n' }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCouponsCouponIdDelete = os
  .route({
    method: 'POST',
    path: '/coupons/{coupon-id}/delete',
    tags: ['coupons'],
    summary: 'Delete a coupon',
    description:
      'If no Subscriptions/Invoices are linked to this Coupon, the Coupon will be deleted from your Chargebee site. This action cannot be undone.\n\nTo ensure that existing Subscriptions/Invoices are not affected, Coupons associated with them will not be deleted, but moved to "Archived" state. Once a Coupon has been archived, it cannot be edited or used again unless [unarchived](/docs/api/coupons/unarchive-a-coupon). Unused Coupons codes are deleted.\n',
  })
  .input(z.object({ 'coupon-id': z.string() }))
  .output(
    z
      .object({
        coupon: CouponSchema.meta({ description: 'Resource object representing coupon\n' }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCouponsCopy = os
  .route({
    method: 'POST',
    path: '/coupons/copy',
    tags: ['coupons'],
    summary: 'Copy a coupon',
    description:
      "Copies a coupon over from one site to another. Copying of [archived](/docs/api/coupons/coupon-object#status) coupons is not supported.\n\nThe item prices that are linked to the coupon in the source site are also linked to the coupon in the destination site. However, this will only work if those item prices exist and with the same [ids](/docs/api/item_prices/item_price-object#id), in the destination site. Hence, it is recommended that the item prices be copied over before copying the coupons.\n\nThe value for [redemptions](/docs/api/coupons/coupon-object#redemptions) is not copied. It is set to `0` for the newly created coupon. Hence, if such a coupon had `expired` in the source site due to `redemptions` having reached [max_redemptions](/docs/api/coupons/coupon-object#max_redemptions), it's [status](/docs/api/coupons/coupon-object#status) would be `active` in the destination site.\n",
  })
  .output(
    z
      .object({
        coupon: CouponSchema.meta({ description: 'Resource object representing coupon\n' }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getCouponsCouponId = os
  .route({
    method: 'GET',
    path: '/coupons/{coupon-id}',
    tags: ['coupons'],
    summary: 'Retrieve a coupon',
    description: 'This API retrieves a specific coupon using the coupon ID.\n',
  })
  .input(z.object({ 'coupon-id': z.string() }))
  .output(
    z
      .object({
        coupon: CouponSchema.meta({ description: 'Resource object representing coupon\n' }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postCouponsCreateForItems = os
  .route({
    method: 'POST',
    path: '/coupons/create_for_items',
    tags: ['coupons'],
    summary: 'Create a coupon for items',
    description: 'This API creates a new coupon for a specific promotion or offers.\n',
  })
  .output(
    z
      .object({
        coupon: CouponSchema.meta({ description: 'Resource object representing coupon\n' }),
      })
      .meta({ examples: [null] }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
