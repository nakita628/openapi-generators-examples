import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProductVariantPriceAddSchema } from '../components'

const t = initTRPC.create()

export const productVariantPriceAddJsonRouter = t.router({
  postProductVariantPriceAddJson: t.procedure
    .input(ProductVariantPriceAddSchema)
    .output(
      z.object({
        result: z.object({ status: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
