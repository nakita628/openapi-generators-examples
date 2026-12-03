import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      limit: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
      offset: v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
        ),
      ),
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
