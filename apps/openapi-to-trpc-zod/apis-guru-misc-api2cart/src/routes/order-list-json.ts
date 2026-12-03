import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ModelResponseOrderListSchema } from '../components'

const t = initTRPC.create()

export const orderListJsonRouter = t.router({
  getOrderListJson: t.procedure
    .input(
      z.object({
        customer_id: z.string().exactOptional(),
        customer_email: z.string().exactOptional(),
        phone: z.string().exactOptional(),
        order_status: z.string().exactOptional(),
        order_status_ids: z.array(z.string()).exactOptional(),
        start: z.int().default(0).exactOptional(),
        count: z.int().default(10).exactOptional(),
        page_cursor: z.string().exactOptional(),
        sort_by: z.string().default('order_id').exactOptional(),
        sort_direction: z.string().default('asc').exactOptional(),
        params: z
          .string()
          .default('order_id,customer,totals,address,items,bundles,status')
          .exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        created_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        ids: z.string().exactOptional(),
        order_ids: z.string().exactOptional(),
        ebay_order_status: z.string().exactOptional(),
        basket_id: z.string().exactOptional(),
        financial_status: z.string().exactOptional(),
        fulfillment_status: z.string().exactOptional(),
        shipping_method: z.string().exactOptional(),
        skip_order_ids: z.string().exactOptional(),
        since_id: z.int().exactOptional(),
        is_deleted: z.boolean().exactOptional(),
        shipping_country_iso3: z.string().exactOptional(),
        enable_cache: z.boolean().default(false).exactOptional(),
        delivery_method: z.string().exactOptional(),
        ship_node_type: z.string().exactOptional(),
        currency_id: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseOrderListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
