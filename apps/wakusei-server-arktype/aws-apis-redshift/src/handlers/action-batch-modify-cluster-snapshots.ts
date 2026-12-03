import { os } from '@orpc/server'
import { type } from 'arktype'
import { StringSchema } from '../components'

export const getActionBatchModifyClusterSnapshots = os
  .route({
    method: 'GET',
    path: '/#Action=BatchModifyClusterSnapshots',
    description: 'Modifies the settings for a set of cluster snapshots.',
    successDescription: 'Success',
  })
  .input(
    type({
      SnapshotIdentifierList: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(StringSchema).and('unknown')).array(),
      ),
      'ManualSnapshotRetentionPeriod?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'BatchModifyClusterSnapshots'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionBatchModifyClusterSnapshots = os
  .route({
    method: 'POST',
    path: '/#Action=BatchModifyClusterSnapshots',
    description: 'Modifies the settings for a set of cluster snapshots.',
    successDescription: 'Success',
  })
  .input(type({ Action: type("'BatchModifyClusterSnapshots'"), Version: type("'2012-12-01'") }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
