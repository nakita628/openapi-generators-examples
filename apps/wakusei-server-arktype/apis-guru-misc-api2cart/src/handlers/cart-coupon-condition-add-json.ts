import { os } from '@orpc/server'
import { type } from 'arktype'

export const postCartCouponConditionAddJson = os
  .route({
    method: 'POST',
    path: '/cart.coupon.condition.add.json',
    tags: ['cart'],
    description: 'Create new coupon condition',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'store_id?': type('string'),
      coupon_id: type('string'),
      'target?': type('string'),
      entity: type("'order' | 'order_shipping_address' | 'product' | 'customer'"),
      key: type(
        "'total' | 'subtotal' | 'shipping_total' | 'total_quantity' | 'total_weight' | 'country' | 'product_id' | 'variant_id' | 'category_id' | 'customer_id' | 'item_price' | 'item_total_price' | 'item_quantity'",
      ),
      operator: type("'==' | '<' | '<=' | '>' | '>=' | 'ONE_OF'"),
      value: type('string'),
    }),
  )
  .output(
    type({
      'result?': type({ 'status?': 'boolean' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
