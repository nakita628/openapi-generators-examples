import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const ratingRouter = t.router({
  getRatingProductId: t.procedure
    .input(z.object({ productId: z.string().meta({ examples: ['1'] }) }))
    .output(
      z
        .object({
          average: z
            .number()
            .meta({ description: 'Avarage rating of the product.', examples: [3.86] })
            .exactOptional(),
          totalCount: z
            .number()
            .meta({ description: 'Total amount of ranting of the product.', examples: [7] })
            .exactOptional(),
        })
        .meta({ description: '', examples: [{ average: 3.86, totalCount: 7 }] }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
