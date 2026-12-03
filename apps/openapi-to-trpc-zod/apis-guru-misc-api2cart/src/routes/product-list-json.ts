import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ModelResponseProductListSchema } from '../components'

const t = initTRPC.create()

export const productListJsonRouter = t.router({
  getProductListJson: t.procedure
    .input(
      z.object({
        page_cursor: z.string().exactOptional(),
        start: z.int().default(0).exactOptional(),
        count: z.int().default(10).exactOptional(),
        params: z.string().default('id,name,description,price,categories_ids').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        category_id: z.string().exactOptional(),
        created_from: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        avail_view: z.boolean().exactOptional(),
        avail_sale: z.boolean().exactOptional(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        currency_id: z.string().exactOptional(),
        product_ids: z.string().exactOptional(),
        since_id: z.int().exactOptional(),
        report_request_id: z.string().exactOptional(),
        disable_report_cache: z.boolean().default(false).exactOptional(),
        sort_by: z.string().default('id').exactOptional(),
        sort_direction: z.string().default('asc').exactOptional(),
        sku: z.string().exactOptional(),
        disable_cache: z.boolean().default(false).exactOptional(),
        brand_name: z.string().exactOptional(),
        product_attributes: z.array(z.string()).exactOptional(),
        status: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(ModelResponseProductListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
