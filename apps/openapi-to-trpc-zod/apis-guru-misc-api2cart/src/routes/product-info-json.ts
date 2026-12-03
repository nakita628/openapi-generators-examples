import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProductSchema } from '../components'

const t = initTRPC.create()

export const productInfoJsonRouter = t.router({
  getProductInfoJson: t.procedure
    .input(
      z.object({
        id: z.string(),
        params: z.string().default('id,name,description,price,categories_ids').exactOptional(),
        response_fields: z.string().exactOptional(),
        exclude: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        currency_id: z.string().exactOptional(),
        report_request_id: z.string().exactOptional(),
        disable_report_cache: z.boolean().default(false).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: ProductSchema.exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
