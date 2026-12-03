import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'

const t = initTRPC.create()

export const bookmarkRouter = t.router({
  postBookmarkGameId: t.procedure
    .input(
      v.object({
        gameId: v.pipe(v.string(), v.metadata({ examples: ['5IrD6Gzz'] })),
        v: v.optional(v.boolean()),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
