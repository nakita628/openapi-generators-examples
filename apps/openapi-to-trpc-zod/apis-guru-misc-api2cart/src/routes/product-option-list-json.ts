import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProductOptionSchema } from '../components'

const t = initTRPC.create()

export const productOptionListJsonRouter = t.router({
  getProductOptionListJson: t.procedure
    .input(
      z.object({
        start: z.int().default(0).exactOptional(),
        count: z.int().default(10).exactOptional(),
        params: z.string().default('id,name,description').exactOptional(),
        exclude: z.string().exactOptional(),
        response_fields: z.string().exactOptional(),
        product_id: z.string().exactOptional(),
        lang_id: z.string().exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ option: z.array(ProductOptionSchema).exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
