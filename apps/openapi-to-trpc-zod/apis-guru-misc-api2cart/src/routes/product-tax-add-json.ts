import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProductTaxAddSchema } from '../components'

const t = initTRPC.create()

export const productTaxAddJsonRouter = t.router({
  postProductTaxAddJson: t.procedure
    .input(ProductTaxAddSchema)
    .output(
      z.object({
        result: z.object({ tax_class_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
