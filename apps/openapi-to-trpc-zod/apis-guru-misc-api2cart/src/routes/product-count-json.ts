import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const productCountJsonRouter = t.router({
  getProductCountJson: t.procedure
    .input(
      z.object({
        category_id: z.string().exactOptional(),
        created_from: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        avail_view: z.boolean().exactOptional(),
        avail_sale: z.boolean().exactOptional(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        product_ids: z.string().exactOptional(),
        report_request_id: z.string().exactOptional(),
        disable_report_cache: z.boolean().default(false).exactOptional(),
        brand_name: z.string().exactOptional(),
        product_attributes: z.array(z.string()).exactOptional(),
        status: z.string().exactOptional(),
        type: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ products_count: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
