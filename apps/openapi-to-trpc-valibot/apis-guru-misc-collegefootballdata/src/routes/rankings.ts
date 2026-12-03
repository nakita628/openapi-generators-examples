import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { RankingWeekSchema } from '../components'

const t = initTRPC.create()

export const rankingsRouter = t.router({
  getRankings: t.procedure
    .input(
      v.object({
        year: v.pipe(v.number(), v.integer(), v.minValue(1936)),
        week: v.optional(v.pipe(v.number(), v.integer(), v.minValue(1), v.maxValue(16))),
        seasonType: v.optional(v.string(), 'regular'),
      }),
    )
    .output(v.array(RankingWeekSchema))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
