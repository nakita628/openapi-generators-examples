import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProductVariantPriceUpdateSchema } from '../components'

const t = initTRPC.create()

export const productVariantPriceUpdateJsonRouter = t.router({
  putProductVariantPriceUpdateJson: t.procedure
    .input(ProductVariantPriceUpdateSchema)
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
