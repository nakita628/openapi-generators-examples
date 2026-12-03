import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionRevokeSnapshotAccess = os
  .route({
    method: 'GET',
    path: '/#Action=RevokeSnapshotAccess',
    description:
      '<p>Removes the ability of the specified Amazon Web Services account to restore the specified snapshot. If the account is currently restoring the snapshot, the restore will run to completion.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SnapshotIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      SnapshotArn: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      SnapshotClusterIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      AccountWithRestoreAccess: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      Action: v.literal('RevokeSnapshotAccess'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionRevokeSnapshotAccess = os
  .route({
    method: 'POST',
    path: '/#Action=RevokeSnapshotAccess',
    description:
      '<p>Removes the ability of the specified Amazon Web Services account to restore the specified snapshot. If the account is currently restoring the snapshot, the restore will run to completion.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('RevokeSnapshotAccess'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
