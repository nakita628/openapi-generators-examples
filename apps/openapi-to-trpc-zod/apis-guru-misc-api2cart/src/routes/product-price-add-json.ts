import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProductPriceAddSchema } from '../components'

const t = initTRPC.create()

export const productPriceAddJsonRouter = t.router({
  postProductPriceAddJson: t.procedure
    .input(ProductPriceAddSchema)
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
