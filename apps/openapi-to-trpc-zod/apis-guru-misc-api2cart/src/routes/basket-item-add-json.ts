import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const basketItemAddJsonRouter = t.router({
  postBasketItemAddJson: t.procedure
    .input(
      z.object({
        customer_id: z.string(),
        product_id: z.string(),
        variant_id: z.string().exactOptional(),
        quantity: z.number().default(0).exactOptional(),
        store_id: z.string().exactOptional(),
      }),
    )
    .output(
      z.object({
        result: z.object({ added: z.boolean().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
