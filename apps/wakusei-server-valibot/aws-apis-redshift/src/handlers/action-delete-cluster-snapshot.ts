import { os } from '@orpc/server'
import * as v from 'valibot'

export const getActionDeleteClusterSnapshot = os
  .route({
    method: 'GET',
    path: '/#Action=DeleteClusterSnapshot',
    description:
      '<p>Deletes the specified manual snapshot. The snapshot must be in the <code>available</code> state, with no other users authorized to access the snapshot. </p> <p>Unlike automated snapshots, manual snapshots are retained even after you delete your cluster. Amazon Redshift does not delete your manual snapshots. You must delete manual snapshot explicitly to avoid getting charged. If other accounts are authorized to access the snapshot, you must revoke all of the authorizations before you can delete the snapshot.</p>',
    successDescription: 'Success',
  })
  .input(
    v.object({
      SnapshotIdentifier: v.pipe(v.string(), v.maxCodePoints(2147483647)),
      SnapshotClusterIdentifier: v.optional(v.pipe(v.string(), v.maxCodePoints(2147483647))),
      Action: v.literal('DeleteClusterSnapshot'),
      Version: v.literal('2012-12-01'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postActionDeleteClusterSnapshot = os
  .route({
    method: 'POST',
    path: '/#Action=DeleteClusterSnapshot',
    description:
      '<p>Deletes the specified manual snapshot. The snapshot must be in the <code>available</code> state, with no other users authorized to access the snapshot. </p> <p>Unlike automated snapshots, manual snapshots are retained even after you delete your cluster. Amazon Redshift does not delete your manual snapshots. You must delete manual snapshot explicitly to avoid getting charged. If other accounts are authorized to access the snapshot, you must revoke all of the authorizations before you can delete the snapshot.</p>',
    successDescription: 'Success',
  })
  .input(v.object({ Action: v.literal('DeleteClusterSnapshot'), Version: v.literal('2012-12-01') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
