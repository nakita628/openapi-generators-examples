import { os } from '@orpc/server'
import * as z from 'zod'

export const getOrderCountJson = os
  .route({
    method: 'GET',
    path: '/order.count.json',
    tags: ['order'],
    description: 'Count orders in store',
    successDescription: 'successful operation',
  })
  .input(
    z.object({
      customer_id: z.string().exactOptional(),
      customer_email: z.string().exactOptional(),
      order_status: z.string().exactOptional(),
      order_status_ids: z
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
      created_to: z.string().exactOptional(),
      created_from: z.string().exactOptional(),
      modified_to: z.string().exactOptional(),
      modified_from: z.string().exactOptional(),
      store_id: z.string().exactOptional(),
      ids: z.string().exactOptional(),
      order_ids: z.string().exactOptional(),
      ebay_order_status: z.string().exactOptional(),
      financial_status: z.string().exactOptional(),
      fulfillment_status: z.string().exactOptional(),
      shipping_method: z.string().exactOptional(),
      delivery_method: z.string().exactOptional(),
      ship_node_type: z.string().exactOptional(),
    }),
  )
  .output(
    z.object({
      result: z.object({ orders_count: z.int().exactOptional() }).exactOptional(),
      return_code: z.int().exactOptional(),
      return_message: z.string().exactOptional(),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
