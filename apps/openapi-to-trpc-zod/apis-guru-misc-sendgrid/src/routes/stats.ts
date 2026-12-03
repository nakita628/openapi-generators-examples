import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { StatsAdvancedGlobalStatsSchema } from '../components'

const t = initTRPC.create()

export const statsRouter = t.router({
  getStats: t.procedure
    .input(
      z.object({
        limit: z.int().exactOptional(),
        offset: z.int().exactOptional(),
        aggregated_by: z.enum(['day', 'week', 'month']).exactOptional(),
        start_date: z.string(),
        end_date: z.string().exactOptional(),
      }),
    )
    .output(
      z.array(
        z.object({
          date: z.string().meta({ description: 'The date the stats were gathered.' }),
          stats: z
            .array(z.object({ metrics: StatsAdvancedGlobalStatsSchema.exactOptional() }))
            .meta({ description: 'The individual email activity stats.' }),
        }),
      ),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
