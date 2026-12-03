import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const productOptionValueUpdateJsonRouter = t.router({
  putProductOptionValueUpdateJson: t.procedure
    .input(
      z.object({
        product_id: z.string(),
        option_id: z.string(),
        option_value_id: z.int(),
        option_value: z.string(),
        price: z.number().exactOptional(),
        quantity: z.number().exactOptional(),
        clear_cache: z.boolean().default(true).exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ updated_items: z.int().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
