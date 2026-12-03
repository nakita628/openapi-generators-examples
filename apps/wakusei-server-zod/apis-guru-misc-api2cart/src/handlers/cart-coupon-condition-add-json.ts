import { os } from '@orpc/server'
import * as z from 'zod'

export const postCartCouponConditionAddJson = os
  .route({
    method: 'POST',
    path: '/cart.coupon.condition.add.json',
    tags: ['cart'],
    description: 'Create new coupon condition',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      store_id: z.string().exactOptional(),
      coupon_id: z.string(),
      target: z.string().default('coupon_prerequisite').exactOptional(),
      entity: z.enum(['order', 'order_shipping_address', 'product', 'customer']),
      key: z.enum([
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
      operator: z.enum(['==', '<', '<=', '>', '>=', 'ONE_OF']),
      value: z.string(),
    }),
  )
  .output(
    z.object({
      result: z.object({ status: z.boolean().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
