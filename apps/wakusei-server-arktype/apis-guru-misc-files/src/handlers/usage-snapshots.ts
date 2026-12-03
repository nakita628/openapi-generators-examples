import { os } from '@orpc/server'
import { type } from 'arktype'
import { UsageSnapshotEntitySchema } from '../components'

export const getUsageSnapshots = os
  .route({
    method: 'GET',
    path: '/usage_snapshots',
    tags: ['usage_snapshots'],
    summary: 'List Usage Snapshots',
    description: 'List Usage Snapshots',
    successDescription: 'A list of UsageSnapshots objects.',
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
    }),
  )
  .output(type(UsageSnapshotEntitySchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
