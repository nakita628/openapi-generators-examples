import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const productAttributeValueUnsetJsonRouter = t.router({
  postProductAttributeValueUnsetJson: t.procedure
    .input(
      z.object({
        product_id: z.string(),
        attribute_id: z.string(),
        store_id: z.string().exactOptional(),
        include_default: z.boolean().default(false).exactOptional(),
        reindex: z.boolean().default(true).exactOptional(),
        clear_cache: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ success: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
