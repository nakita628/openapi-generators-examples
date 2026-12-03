import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'offset?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'aggregated_by?': type("'day' | 'week' | 'month'"),
      start_date: type('string'),
      'end_date?': type('string'),
    }),
  )
  .output(
    type(
      type({
        date: type('string').describe('The date the stats were gathered.'),
        stats: type(type({ 'metrics?': StatsAdvancedGlobalStatsSchema }))
          .array()
          .describe('The individual email activity stats.'),
      }),
    ).array(),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
