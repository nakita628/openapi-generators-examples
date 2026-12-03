import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ProductAddSchema } from '../components'

const t = initTRPC.create()

export const productAddJsonRouter = t.router({
  postProductAddJson: t.procedure
    .input(ProductAddSchema)
    .output(
      z.object({
        result: z.object({ product_id: z.string().exactOptional() }).exactOptional(),
        return_code: z.int().exactOptional(),
        return_message: z.string().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
