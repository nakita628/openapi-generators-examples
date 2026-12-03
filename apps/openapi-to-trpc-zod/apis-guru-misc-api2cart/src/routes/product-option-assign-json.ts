import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const productOptionAssignJsonRouter = t.router({
  postProductOptionAssignJson: t.procedure
    .input(
      z.object({
        product_id: z.string(),
        option_id: z.string(),
        required: z.boolean().default(false).exactOptional(),
        sort_order: z.int().default(0).exactOptional(),
        option_values: z.string().exactOptional(),
        clear_cache: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ product_option_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
