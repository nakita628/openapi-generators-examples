import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MatchResponseSchema } from '../components'

const t = initTRPC.create()

export const matchesRouter = t.router({
  getMatchesMatchId: t.procedure
    .input(z.object({ match_id: z.int() }))
    .output(MatchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
