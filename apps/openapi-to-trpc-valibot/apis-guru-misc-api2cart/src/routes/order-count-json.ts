import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const orderCountJsonRouter = t.router({
  getOrderCountJson: t.procedure
    .input(
      v.partial(
        v.object({
          customer_id: v.string(),
          customer_email: v.string(),
          order_status: v.string(),
          order_status_ids: v.array(v.string()),
          created_to: v.string(),
          created_from: v.string(),
          modified_to: v.string(),
          modified_from: v.string(),
          store_id: v.string(),
          ids: v.string(),
          order_ids: v.string(),
          ebay_order_status: v.string(),
          financial_status: v.string(),
          fulfillment_status: v.string(),
          shipping_method: v.string(),
          delivery_method: v.string(),
          ship_node_type: v.string(),
        }),
      ),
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
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
