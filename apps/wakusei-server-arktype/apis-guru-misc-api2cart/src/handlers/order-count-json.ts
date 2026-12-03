import { os } from '@orpc/server'
import { type } from 'arktype'

export const getOrderCountJson = os
  .route({
    method: 'GET',
    path: '/order.count.json',
    tags: ['order'],
    description: 'Count orders in store',
    successDescription: 'successful operation',
  })
  .input(
    type({
      'customer_id?': type('string'),
      'customer_email?': type('string'),
      'order_status?': type('string'),
      'order_status_ids?': type('unknown').pipe(
        (data) => {
          if (typeof data !== 'string') return data
          const text = data
          return text === '' ? [] : text.split(',')
        },
        type('unknown')
          .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
          .to('string[]'),
      ),
      'created_to?': type('string'),
      'created_from?': type('string'),
      'modified_to?': type('string'),
      'modified_from?': type('string'),
      'store_id?': type('string'),
      'ids?': type('string'),
      'order_ids?': type('string'),
      'ebay_order_status?': type('string'),
      'financial_status?': type('string'),
      'fulfillment_status?': type('string'),
      'shipping_method?': type('string'),
      'delivery_method?': type('string'),
      'ship_node_type?': type('string'),
    }),
  )
  .output(
    type({
      'result?': type({ 'orders_count?': 'number.integer' }),
      'return_code?': 'number.integer',
      'return_message?': 'string',
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
