import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ParsedMatchesResponseSchema } from '../components'

const t = initTRPC.create()

export const parsedMatchesRouter = t.router({
  getParsedMatches: t.procedure
    .input(v.partial(v.object({ less_than_match_id: v.pipe(v.number(), v.integer()) })))
    .output(v.array(ParsedMatchesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
