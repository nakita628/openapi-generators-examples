import { os } from '@orpc/server'
import { type } from 'arktype'
import { SnapshotInfoSchema } from '../components'

export const getSnapshots = os
  .route({
    method: 'GET',
    path: '/snapshots',
    tags: ['snapshots'],
    summary: 'List snapshots',
    description: 'List all snapshots for the team',
    successDescription: 'Successfully returned snapshots',
  })
  .input(
    type({
      'sandboxID?': type('string').describe('Filter snapshots by source sandbox ID'),
      'name?': type('string'),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'nextToken?': type('string'),
    }),
  )
  .output(type(SnapshotInfoSchema).array())
  .handler(async ({ input }) => { throw new Error('Not implemented') })
