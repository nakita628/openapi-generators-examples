import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const productOptionValueAssignJsonRouter = t.router({
  postProductOptionValueAssignJson: t.procedure
    .input(
      z.object({
        product_option_id: z.int(),
        option_value_id: z.int(),
        clear_cache: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ product_option_value_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
