import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const bookmarkRouter = t.router({
  postBookmarkGameId: t.procedure
    .input(
      z.object({
        gameId: z.string().meta({ examples: ['5IrD6Gzz'] }),
        v: z.boolean().exactOptional(),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
