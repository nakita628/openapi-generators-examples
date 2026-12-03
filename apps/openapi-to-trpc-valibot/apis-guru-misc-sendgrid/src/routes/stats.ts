import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { StatsAdvancedGlobalStatsSchema } from '../components'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStats: t.procedure
    .input(
      v.object({
        limit: v.optional(v.pipe(v.number(), v.integer())),
        offset: v.optional(v.pipe(v.number(), v.integer())),
        aggregated_by: v.optional(v.picklist(['day', 'week', 'month'])),
        start_date: v.string(),
        end_date: v.optional(v.string()),
      }),
    )
    .output(
      v.array(
        v.object({
          date: v.pipe(v.string(), v.description('The date the stats were gathered.')),
          stats: v.pipe(
            v.array(v.partial(v.object({ metrics: StatsAdvancedGlobalStatsSchema }))),
            v.description('The individual email activity stats.'),
          ),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
