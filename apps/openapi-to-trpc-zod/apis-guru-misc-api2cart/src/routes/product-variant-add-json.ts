import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProductVariantAddSchema } from '../components'

const t = initTRPC.create()

export const productVariantAddJsonRouter = t.router({
  postProductVariantAddJson: t.procedure
    .input(ProductVariantAddSchema)
    .output(
      z.object({
        result: z.object({ product_variant_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
