import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const ratingRouter = t.router({
  getRatingProductId: t.procedure
    .input(v.object({ productId: v.pipe(v.string(), v.metadata({ examples: ['1'] })) }))
    .output(
      v.pipe(
        v.partial(
          v.object({
            average: v.pipe(
              v.number(),
              v.description('Avarage rating of the product.'),
              v.metadata({ examples: [3.86] }),
            ),
            totalCount: v.pipe(
              v.number(),
              v.description('Total amount of ranting of the product.'),
              v.metadata({ examples: [7] }),
            ),
          }),
        ),
        v.description(''),
        v.metadata({ examples: [{ average: 3.86, totalCount: 7 }] }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
