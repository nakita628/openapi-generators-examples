import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { CouponSchema } from '../components'

const t = initTRPC.create()

export const couponsRouter = t.router({
  getCoupons: t.procedure
    .input(
      v.object({
        limit: v.pipe(
          v.optional(
            v.pipe(
              v.number(),
              v.integer(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            10,
          ),
          v.metadata({ examples: [null] }),
        ),
        offset: v.optional(
          v.pipe(v.pipe(v.string(), v.maxCodePoints(1000)), v.metadata({ examples: [null] })),
        ),
        id: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                starts_with: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['OFF2008'], deprecated: false }),
          ),
        ),
        name: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                starts_with: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['Offer 10'], deprecated: false }),
          ),
        ),
        discount_type: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist(['fixed_amount', 'percentage', 'offer_quantity']),
                  v.description(
                    '* `fixed_amount` - The specified amount will be deducted.\n* `percentage` - The specified percentage will be deducted.\n* `offer_quantity` - The specified units will be offered without any deduction.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.picklist(['fixed_amount', 'percentage', 'offer_quantity']),
                  v.description(
                    '* `fixed_amount` - The specified amount will be deducted.\n* `percentage` - The specified percentage will be deducted.\n* `offer_quantity` - The specified units will be offered without any deduction.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.picklist(['fixed_amount', 'percentage', 'offer_quantity']),
                  v.description(
                    '* `fixed_amount` - The specified amount will be deducted.\n* `percentage` - The specified percentage will be deducted.\n* `offer_quantity` - The specified units will be offered without any deduction.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.picklist(['fixed_amount', 'percentage', 'offer_quantity']),
                  v.description(
                    '* `fixed_amount` - The specified amount will be deducted.\n* `percentage` - The specified percentage will be deducted.\n* `offer_quantity` - The specified units will be offered without any deduction.',
                  ),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['fixed_amount'], deprecated: false }),
          ),
        ),
        duration_type: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist(['one_time', 'forever', 'limited_period']),
                  v.description(
                    '* `one_time` - The coupon stays attached to the subscription till it is applied on an invoice **once**. It is removed after that from the subscription.\n* `forever` - The coupon is attached to the subscription and applied on the invoices until explicitly removed.\n* `limited_period` - The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period` and `period_unit`.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.picklist(['one_time', 'forever', 'limited_period']),
                  v.description(
                    '* `one_time` - The coupon stays attached to the subscription till it is applied on an invoice **once**. It is removed after that from the subscription.\n* `forever` - The coupon is attached to the subscription and applied on the invoices until explicitly removed.\n* `limited_period` - The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period` and `period_unit`.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.picklist(['one_time', 'forever', 'limited_period']),
                  v.description(
                    '* `one_time` - The coupon stays attached to the subscription till it is applied on an invoice **once**. It is removed after that from the subscription.\n* `forever` - The coupon is attached to the subscription and applied on the invoices until explicitly removed.\n* `limited_period` - The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period` and `period_unit`.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.picklist(['one_time', 'forever', 'limited_period']),
                  v.description(
                    '* `one_time` - The coupon stays attached to the subscription till it is applied on an invoice **once**. It is removed after that from the subscription.\n* `forever` - The coupon is attached to the subscription and applied on the invoices until explicitly removed.\n* `limited_period` - The discount is attached to the subscription and applied on the invoices for a limited duration. This duration starts from the point it is applied to an invoice for the first time and expires after a period specified by `period` and `period_unit`.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['forever'], deprecated: false }),
          ),
        ),
        status: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist(['active', 'expired', 'archived', 'deleted', 'future']),
                  v.description(
                    '* `active` - Can be applied to a subscription.\n* `expired` - Cannot be applied to a subscription. A coupon may expire due to exceeding [max_redemptions](/docs/api/coupons?#coupon_max_redemptions) or [valid_till](/docs/api/coupons?#coupon_valid_till) date is past. Existing associations remain unaffected.\n* `archived` - Cannot be applied to a subscription. Existing associations remain unaffected.\n* `deleted` - Indicates the coupon has been deleted.\n* `future` - The coupon is scheduled to start at a future date and cannot be applied to a subscription. From the valid_from date, the status changes to active.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.picklist(['active', 'expired', 'archived', 'deleted', 'future']),
                  v.description(
                    '* `active` - Can be applied to a subscription.\n* `expired` - Cannot be applied to a subscription. A coupon may expire due to exceeding [max_redemptions](/docs/api/coupons?#coupon_max_redemptions) or [valid_till](/docs/api/coupons?#coupon_valid_till) date is past. Existing associations remain unaffected.\n* `archived` - Cannot be applied to a subscription. Existing associations remain unaffected.\n* `deleted` - Indicates the coupon has been deleted.\n* `future` - The coupon is scheduled to start at a future date and cannot be applied to a subscription. From the valid_from date, the status changes to active.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.picklist(['active', 'expired', 'archived', 'deleted', 'future']),
                  v.description(
                    '* `active` - Can be applied to a subscription.\n* `expired` - Cannot be applied to a subscription. A coupon may expire due to exceeding [max_redemptions](/docs/api/coupons?#coupon_max_redemptions) or [valid_till](/docs/api/coupons?#coupon_valid_till) date is past. Existing associations remain unaffected.\n* `archived` - Cannot be applied to a subscription. Existing associations remain unaffected.\n* `deleted` - Indicates the coupon has been deleted.\n* `future` - The coupon is scheduled to start at a future date and cannot be applied to a subscription. From the valid_from date, the status changes to active.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.picklist(['active', 'expired', 'archived', 'deleted', 'future']),
                  v.description(
                    '* `active` - Can be applied to a subscription.\n* `expired` - Cannot be applied to a subscription. A coupon may expire due to exceeding [max_redemptions](/docs/api/coupons?#coupon_max_redemptions) or [valid_till](/docs/api/coupons?#coupon_valid_till) date is past. Existing associations remain unaffected.\n* `archived` - Cannot be applied to a subscription. Existing associations remain unaffected.\n* `deleted` - Indicates the coupon has been deleted.\n* `future` - The coupon is scheduled to start at a future date and cannot be applied to a subscription. From the valid_from date, the status changes to active.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['active'], deprecated: false }),
          ),
        ),
        apply_on: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.picklist(['invoice_amount', 'each_specified_item']),
                  v.description(
                    '* `invoice_amount` - The coupon is applied to the invoice `sub_total`.\n* `specified_items_total` - **(Deprecated)** Discount will be applied to the total of plan and addon items specified.\n* `each_specified_item` -\n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the item price specified by `item_price_id`.  \n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the plan or addon specified by `plan_ids` and `addon_ids`.\n* `each_unit_of_specified_items` - **(Deprecated)** Discount will be applied to each unit of plan and addon items specified.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.picklist(['invoice_amount', 'each_specified_item']),
                  v.description(
                    '* `invoice_amount` - The coupon is applied to the invoice `sub_total`.\n* `specified_items_total` - **(Deprecated)** Discount will be applied to the total of plan and addon items specified.\n* `each_specified_item` -\n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the item price specified by `item_price_id`.  \n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the plan or addon specified by `plan_ids` and `addon_ids`.\n* `each_unit_of_specified_items` - **(Deprecated)** Discount will be applied to each unit of plan and addon items specified.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.picklist(['invoice_amount', 'each_specified_item']),
                  v.description(
                    '* `invoice_amount` - The coupon is applied to the invoice `sub_total`.\n* `specified_items_total` - **(Deprecated)** Discount will be applied to the total of plan and addon items specified.\n* `each_specified_item` -\n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the item price specified by `item_price_id`.  \n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the plan or addon specified by `plan_ids` and `addon_ids`.\n* `each_unit_of_specified_items` - **(Deprecated)** Discount will be applied to each unit of plan and addon items specified.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.picklist(['invoice_amount', 'each_specified_item']),
                  v.description(
                    '* `invoice_amount` - The coupon is applied to the invoice `sub_total`.\n* `specified_items_total` - **(Deprecated)** Discount will be applied to the total of plan and addon items specified.\n* `each_specified_item` -\n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the item price specified by `item_price_id`.  \n  The coupon is applied to the `invoice.line_item.amount` that corresponds to the plan or addon specified by `plan_ids` and `addon_ids`.\n* `each_unit_of_specified_items` - **(Deprecated)** Discount will be applied to each unit of plan and addon items specified.\n',
                  ),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['invoice_amount'], deprecated: false }),
          ),
        ),
        created_at: v.optional(
          v.pipe(
            v.partial(
              v.object({
                after: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                before: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                on: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                between: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['145222875'], deprecated: false }),
          ),
        ),
        updated_at: v.optional(
          v.pipe(
            v.partial(
              v.object({
                after: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                before: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                on: v.pipe(
                  v.pipe(v.string(), v.regex(/^\d{10}$/)),
                  v.metadata({ examples: [null] }),
                ),
                between: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[\d{10},\d{10}\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['1243545465'], deprecated: false }),
          ),
        ),
        sort_by: v.optional(
          v.pipe(
            v.partial(
              v.looseObject({
                asc: v.pipe(v.literal('created_at'), v.metadata({ examples: [null] })),
                desc: v.pipe(v.literal('created_at'), v.metadata({ examples: [null] })),
              }),
            ),
            v.metadata({ examples: [null] }),
          ),
        ),
        currency_code: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                is_not: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                starts_with: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
                not_in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['USD'], deprecated: false }),
          ),
        ),
        applicable_item_price_ids: v.optional(
          v.pipe(
            v.partial(
              v.object({
                is: v.pipe(
                  v.pipe(v.string(), v.minCodePoints(1)),
                  v.metadata({ examples: [null] }),
                ),
                in: v.pipe(
                  v.pipe(v.string(), v.regex(/^\[(.*)(,.*)*\]$/)),
                  v.metadata({ examples: [null] }),
                ),
              }),
            ),
            v.metadata({ examples: ['day-pass-USD'], deprecated: false }),
          ),
        ),
      }),
    )
    .output(
      v.pipe(
        v.object({
          list: v.pipe(
            v.array(
              v.pipe(
                v.object({
                  coupon: v.pipe(
                    CouponSchema,
                    v.description('Resource object representing coupon'),
                  ),
                }),
                v.metadata({ examples: [null] }),
              ),
            ),
            v.metadata({ examples: [null] }),
          ),
          next_offset: v.optional(
            v.pipe(
              v.pipe(v.string(), v.maxCodePoints(1000)),
              v.description(
                'This attribute is returned only if more resources are present. To fetch the next set of resources use this value for the input parameter `offset`.\n',
              ),
              v.metadata({ examples: [null] }),
            ),
          ),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCouponsCouponIdUpdateForItems: t.procedure
    .input(v.object({ 'coupon-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          coupon: v.pipe(CouponSchema, v.description('Resource object representing coupon\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCouponsCouponIdUnarchive: t.procedure
    .input(v.object({ 'coupon-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          coupon: v.pipe(CouponSchema, v.description('Resource object representing coupon\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCouponsCouponIdDelete: t.procedure
    .input(v.object({ 'coupon-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          coupon: v.pipe(CouponSchema, v.description('Resource object representing coupon\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCouponsCopy: t.procedure
    .output(
      v.pipe(
        v.object({
          coupon: v.pipe(CouponSchema, v.description('Resource object representing coupon\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCouponsCouponId: t.procedure
    .input(v.object({ 'coupon-id': v.string() }))
    .output(
      v.pipe(
        v.object({
          coupon: v.pipe(CouponSchema, v.description('Resource object representing coupon\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCouponsCreateForItems: t.procedure
    .output(
      v.pipe(
        v.object({
          coupon: v.pipe(CouponSchema, v.description('Resource object representing coupon\n')),
        }),
        v.metadata({ examples: [null] }),
      ),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
