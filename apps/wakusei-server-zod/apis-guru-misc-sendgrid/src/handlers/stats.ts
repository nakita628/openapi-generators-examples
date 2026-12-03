import { os } from '@orpc/server'
import * as z from 'zod'
import { StatsAdvancedGlobalStatsSchema } from '../components'

export const getStats = os
  .route({
    method: 'GET',
    path: '/stats',
    tags: ['Stats'],
    summary: 'Retrieve global email statistics',
    description:
      '**This endpoint allows you to retrieve all of your global email statistics between a given date range.**\n\nParent accounts will see aggregated stats for their account and all subuser accounts. Subuser accounts will only see their own stats.',
  })
  .input(
    z.object({
      limit: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
      offset: z
        .preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        )
        .exactOptional(),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
