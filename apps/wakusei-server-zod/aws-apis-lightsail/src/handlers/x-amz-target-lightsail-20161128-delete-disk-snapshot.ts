import { os } from '@orpc/server'
import { DeleteDiskSnapshotRequestSchema, DeleteDiskSnapshotResultSchema } from '../components'

export const postXAmzTargetLightsail20161128DeleteDiskSnapshot = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.DeleteDiskSnapshot',
    description:
      '<p>Deletes the specified disk snapshot.</p> <p>When you make periodic snapshots of a disk, the snapshots are incremental, and only the blocks on the device that have changed since your last snapshot are saved in the new snapshot. When you delete a snapshot, only the data not needed for any other snapshot is removed. So regardless of which prior snapshots have been deleted, all active snapshots will have access to all the information needed to restore the disk.</p> <p>The <code>delete disk snapshot</code> operation supports tag-based access control via resource tags applied to the resource identified by <code>disk snapshot name</code>. For more information, see the <a href="https://lightsail.aws.amazon.com/ls/docs/en_us/articles/amazon-lightsail-controlling-access-using-tags">Amazon Lightsail Developer Guide</a>.</p>',
    successDescription: 'Success',
  })
  .input(DeleteDiskSnapshotRequestSchema)
  .output(DeleteDiskSnapshotResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
