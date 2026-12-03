import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RankingsResponseSchema } from '../components'

const t = initTRPC.create()

export const rankingsRouter = t.router({
  getRankings: t.procedure
    .input(z.object({ hero_id: z.string() }))
    .output(RankingsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
