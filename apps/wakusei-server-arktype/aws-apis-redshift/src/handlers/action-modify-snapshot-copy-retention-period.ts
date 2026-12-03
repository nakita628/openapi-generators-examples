import { os } from '@orpc/server'
import { type } from 'arktype'

export const getActionModifySnapshotCopyRetentionPeriod = os
  .route({
    method: 'GET',
    path: '/#Action=ModifySnapshotCopyRetentionPeriod',
    description:
      'Modifies the number of days to retain snapshots in the destination Amazon Web Services Region after they are copied from the source Amazon Web Services Region. By default, this operation only changes the retention period of copied automated snapshots. The retention periods for both new and existing copied automated snapshots are updated with the new retention period. You can set the manual option to change only the retention periods of copied manual snapshots. If you set this option, only newly copied manual snapshots have the new retention period. ',
    successDescription: 'Success',
  })
  .input(
    type({
      ClusterIdentifier: type('string').narrow(
        (data, ctx) =>
          [...data].length <= 2147483647 || ctx.mustBe('at most 2147483647 characters'),
      ),
      RetentionPeriod: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'Manual?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      Action: type("'ModifySnapshotCopyRetentionPeriod'"),
      Version: type("'2012-12-01'"),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionModifySnapshotCopyRetentionPeriod = os
  .route({
    method: 'POST',
    path: '/#Action=ModifySnapshotCopyRetentionPeriod',
    description:
      'Modifies the number of days to retain snapshots in the destination Amazon Web Services Region after they are copied from the source Amazon Web Services Region. By default, this operation only changes the retention period of copied automated snapshots. The retention periods for both new and existing copied automated snapshots are updated with the new retention period. You can set the manual option to change only the retention periods of copied manual snapshots. If you set this option, only newly copied manual snapshots have the new retention period. ',
    successDescription: 'Success',
  })
  .input(
    type({ Action: type("'ModifySnapshotCopyRetentionPeriod'"), Version: type("'2012-12-01'") }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })
