import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ParsedMatchesResponseSchema } from '../components'

const t = initTRPC.create()

export const parsedMatchesRouter = t.router({
  getParsedMatches: t.procedure
    .input(z.object({ less_than_match_id: z.int().exactOptional() }))
    .output(z.array(ParsedMatchesResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
