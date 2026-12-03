import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const productOptionValueAddJsonRouter = t.router({
  postProductOptionValueAddJson: t.procedure
    .input(
      z.object({
        product_id: z.string(),
        option_id: z.string(),
        option_value: z.string(),
        sort_order: z.int().default(0).exactOptional(),
        clear_cache: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ option_value_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
