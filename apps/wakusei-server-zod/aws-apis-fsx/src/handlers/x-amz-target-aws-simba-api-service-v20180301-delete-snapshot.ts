import { os } from '@orpc/server'
import { DeleteSnapshotRequestSchema, DeleteSnapshotResponseSchema } from '../components'

export const postXAmzTargetAWSSimbaAPIServiceV20180301DeleteSnapshot = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSSimbaAPIService_v20180301.DeleteSnapshot',
    description:
      "<p>Deletes an Amazon FSx for OpenZFS snapshot. After deletion, the snapshot no longer exists, and its data is gone. Deleting a snapshot doesn't affect snapshots stored in a file system backup. </p> <p>The <code>DeleteSnapshot</code> operation returns instantly. The snapshot appears with the lifecycle status of <code>DELETING</code> until the deletion is complete.</p>",
    successDescription: 'Success',
  })
  .input(DeleteSnapshotRequestSchema)
  .output(DeleteSnapshotResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
