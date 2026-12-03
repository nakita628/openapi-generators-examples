import { os } from '@orpc/server'
import * as v from 'valibot'

export const getOrderCountJson = os
  .route({
    method: 'GET',
    path: '/order.count.json',
    tags: ['order'],
    description: 'Count orders in store',
    successDescription: 'successful operation',
  })
  .input(
    v.object({
      customer_id: v.optional(v.string()),
      customer_email: v.optional(v.string()),
      order_status: v.optional(v.string()),
      order_status_ids: v.optional(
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
      created_to: v.optional(v.string()),
      created_from: v.optional(v.string()),
      modified_to: v.optional(v.string()),
      modified_from: v.optional(v.string()),
      store_id: v.optional(v.string()),
      ids: v.optional(v.string()),
      order_ids: v.optional(v.string()),
      ebay_order_status: v.optional(v.string()),
      financial_status: v.optional(v.string()),
      fulfillment_status: v.optional(v.string()),
      shipping_method: v.optional(v.string()),
      delivery_method: v.optional(v.string()),
      ship_node_type: v.optional(v.string()),
    }),
  )
  .output(
    v.partial(
      v.object({
        result: v.partial(v.object({ orders_count: v.pipe(v.number(), v.integer()) })),
        return_code: v.pipe(v.number(), v.integer()),
        return_message: v.string(),
      }),
    ),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
