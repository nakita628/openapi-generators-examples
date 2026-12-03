import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ModelResponseOrderListSchema } from '../components'

const t = initTRPC.create()

export const orderListJsonRouter = t.router({
  getOrderListJson: t.procedure
    .input(
      v.object({
        customer_id: v.optional(v.string()),
        customer_email: v.optional(v.string()),
        phone: v.optional(v.string()),
        order_status: v.optional(v.string()),
        order_status_ids: v.optional(v.array(v.string())),
        start: v.optional(v.pipe(v.number(), v.integer()), 0),
        count: v.optional(v.pipe(v.number(), v.integer()), 10),
        page_cursor: v.optional(v.string()),
        sort_by: v.optional(v.string(), 'order_id'),
        sort_direction: v.optional(v.string(), 'asc'),
        params: v.optional(v.string(), 'order_id,customer,totals,address,items,bundles,status'),
        response_fields: v.optional(v.string()),
        exclude: v.optional(v.string()),
        created_to: v.optional(v.string()),
        created_from: v.optional(v.string()),
        modified_to: v.optional(v.string()),
        modified_from: v.optional(v.string()),
        store_id: v.optional(v.string()),
        ids: v.optional(v.string()),
        order_ids: v.optional(v.string()),
        ebay_order_status: v.optional(v.string()),
        basket_id: v.optional(v.string()),
        financial_status: v.optional(v.string()),
        fulfillment_status: v.optional(v.string()),
        shipping_method: v.optional(v.string()),
        skip_order_ids: v.optional(v.string()),
        since_id: v.optional(v.pipe(v.number(), v.integer())),
        is_deleted: v.optional(v.boolean()),
        shipping_country_iso3: v.optional(v.string()),
        enable_cache: v.optional(v.boolean(), false),
        delivery_method: v.optional(v.string()),
        ship_node_type: v.optional(v.string()),
        currency_id: v.optional(v.string()),
      }),
    )
    .output(ModelResponseOrderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
