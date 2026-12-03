import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionEnableSnapshotCopy = os
  .route({
    method: 'GET',
    path: '/#Action=EnableSnapshotCopy',
    description:
      'Enables the automatic copy of snapshots from one region to another region for a specified cluster.',
    successDescription: 'Success',
  })
  .input(
    type({
      ClusterIdentifier: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      DestinationRegion: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'RetentionPeriod?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'SnapshotCopyGrantName?': type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      'ManualSnapshotRetentionPeriod?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      Action: type("'EnableSnapshotCopy'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionEnableSnapshotCopy = os
  .route({
    method: 'POST',
    path: '/#Action=EnableSnapshotCopy',
    description:
      'Enables the automatic copy of snapshots from one region to another region for a specified cluster.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'EnableSnapshotCopy'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
