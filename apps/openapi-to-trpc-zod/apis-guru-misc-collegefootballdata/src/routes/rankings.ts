import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { RankingWeekSchema } from '../components'

const t = initTRPC.create()

export const rankingsRouter = t.router({
  getRankings: t.procedure
    .input(
      z.object({
        year: z.int().min(1936),
        week: z.int().min(1).max(16).exactOptional(),
        seasonType: z.string().default('regular').exactOptional(),
      }),
    )
    .output(z.array(RankingWeekSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
