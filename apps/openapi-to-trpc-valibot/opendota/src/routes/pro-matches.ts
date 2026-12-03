import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { MatchObjectResponseSchema } from '../components'

const t = initTRPC.create()

export const proMatchesRouter = t.router({
  getProMatches: t.procedure
    .input(v.partial(v.object({ less_than_match_id: v.pipe(v.number(), v.integer()) })))
    .output(v.array(MatchObjectResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
