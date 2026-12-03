import { os } from '@orpc/server'
import { type } from 'arktype'
import { UsageDailySnapshotEntitySchema } from '../components'

export const getUsageDailySnapshots = os
  .route({
    method: 'GET',
    path: '/usage_daily_snapshots',
    tags: ['usage_daily_snapshots'],
    summary: 'List Usage Daily Snapshots',
    description: 'List Usage Daily Snapshots',
    successDescription: 'A list of UsageDailySnapshots objects.',
  })
  .input(
    type({
      'cursor?': type('string'),
      'per_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'sort_by?': type({}),
      'filter?': type({}),
      'filter_gt?': type({}),
      'filter_gteq?': type({}),
      'filter_like?': type({}),
      'filter_lt?': type({}),
      'filter_lteq?': type({}),
    }),
  )
  .output(type(UsageDailySnapshotEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
