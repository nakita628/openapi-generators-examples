import { os } from '@orpc/server'
import * as z from 'zod'

export const getActionRevokeSnapshotAccess = os
  .route({
    method: 'GET',
    path: '/#Action=RevokeSnapshotAccess',
    description:
      '<p>Removes the ability of the specified Amazon Web Services account to restore the specified snapshot. If the account is currently restoring the snapshot, the restore will run to completion.</p> <p> For more information about working with snapshots, go to <a href="https://docs.aws.amazon.com/redshift/latest/mgmt/working-with-snapshots.html">Amazon Redshift Snapshots</a> in the <i>Amazon Redshift Cluster Management Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(
    z.object({
      SnapshotIdentifier: z.string().max(2147483647).exactOptional(),
      SnapshotArn: z.string().max(2147483647).exactOptional(),
      SnapshotClusterIdentifier: z.string().max(2147483647).exactOptional(),
      AccountWithRestoreAccess: z.string().max(2147483647),
      Action: z.literal('RevokeSnapshotAccess'),
      Version: z.literal('2012-12-01'),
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
  .input(z.object({ Action: z.literal('RevokeSnapshotAccess'), Version: z.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
