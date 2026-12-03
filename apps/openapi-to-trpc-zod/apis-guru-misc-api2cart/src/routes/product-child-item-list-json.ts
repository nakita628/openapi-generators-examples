import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ModelResponseProductChildItemListSchema } from '../components'

const t = initTRPC.create()

export const productChildItemListJsonRouter = t.router({
  getProductChildItemListJson: t.procedure
    .input(
      z.object({
        page_cursor: z.string().exactOptional(),
        start: z.int().default(0).exactOptional(),
        count: z.int().default(10).exactOptional(),
        params: z.string().default('force_all').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        created_from: z.string().exactOptional(),
        created_to: z.string().exactOptional(),
        modified_from: z.string().exactOptional(),
        modified_to: z.string().exactOptional(),
        product_id: z.string().exactOptional(),
        product_ids: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        currency_id: z.string().exactOptional(),
        avail_sale: z.boolean().exactOptional(),
        report_request_id: z.string().exactOptional(),
        disable_report_cache: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(ModelResponseProductChildItemListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
