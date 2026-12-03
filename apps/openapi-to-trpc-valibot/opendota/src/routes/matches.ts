import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MatchResponseSchema } from '../components'

const t = initTRPC.create()

export const matchesRouter = t.router({
  getMatchesMatchId: t.procedure
    .input(v.object({ match_id: v.pipe(v.number(), v.integer()) }))
    .output(MatchResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
