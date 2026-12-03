import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { MatchObjectResponseSchema } from '../components'

const t = initTRPC.create()

export const proMatchesRouter = t.router({
  getProMatches: t.procedure
    .input(z.object({ less_than_match_id: z.int().exactOptional() }))
    .output(z.array(MatchObjectResponseSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
