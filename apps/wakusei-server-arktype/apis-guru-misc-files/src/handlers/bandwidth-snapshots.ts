import { os } from '@orpc/server'
import { type } from 'arktype'
import { BandwidthSnapshotEntitySchema } from '../components'

export const getBandwidthSnapshots = os
  .route({
    method: 'GET',
    path: '/bandwidth_snapshots',
    tags: ['bandwidth_snapshots'],
    summary: 'List Bandwidth Snapshots',
    description: 'List Bandwidth Snapshots',
    successDescription: 'A list of BandwidthSnapshots objects.',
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
  .output(type(BandwidthSnapshotEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
