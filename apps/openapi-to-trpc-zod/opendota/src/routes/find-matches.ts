import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'

const t = initTRPC.create()

export const findMatchesRouter = t.router({
  getFindMatches: t.procedure
    .input(
      z.object({
        teamA: z.array(z.int()).exactOptional(),
        teamB: z.array(z.int()).exactOptional(),
      }),
    )
    .output(z.array(z.object({})))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
