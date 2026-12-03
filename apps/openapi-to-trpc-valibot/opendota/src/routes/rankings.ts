import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RankingsResponseSchema } from '../components'

const t = initTRPC.create()

export const rankingsRouter = t.router({
  getRankings: t.procedure
    .input(v.object({ hero_id: v.string() }))
    .output(RankingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
