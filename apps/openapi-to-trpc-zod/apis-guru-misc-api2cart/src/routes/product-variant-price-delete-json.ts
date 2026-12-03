import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const productVariantPriceDeleteJsonRouter = t.router({
  deleteProductVariantPriceDeleteJson: t.procedure
    .input(z.object({ id: z.string(), group_prices: z.string().exactOptional() }))
    .output(
      z.object({
        result: z.object({ deleted: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
