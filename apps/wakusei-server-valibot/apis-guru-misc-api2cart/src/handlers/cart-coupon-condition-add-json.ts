import { os } from '@orpc/server'
import * as v from 'valibot'

export const postCartCouponConditionAddJson = os
  .route({
    method: 'POST',
    path: '/cart.coupon.condition.add.json',
    tags: ['cart'],
    description: 'Create new coupon condition',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      store_id: v.optional(v.string()),
      coupon_id: v.string(),
      target: v.optional(v.optional(v.string(), 'coupon_prerequisite')),
      entity: v.picklist(['order', 'order_shipping_address', 'product', 'customer']),
      key: v.picklist([
        'total',
        'subtotal',
        'shipping_total',
        'total_quantity',
        'total_weight',
        'country',
        'product_id',
        'variant_id',
        'category_id',
        'customer_id',
        'item_price',
        'item_total_price',
        'item_quantity',
      ]),
      operator: v.picklist(['==', '<', '<=', '>', '>=', 'ONE_OF']),
      value: v.string(),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ status: v.boolean() })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
