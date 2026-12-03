import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const hyponymsRouter = t.router({
  getHyponyms: t.procedure
    .input(
      v.partial(
        v.object({
          family: v.pipe(v.string(), v.metadata({ examples: ['{family_id}'] })),
          maxLevel: v.pipe(v.string(), v.metadata({ examples: ['{max_number_of_levels}'] })),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
