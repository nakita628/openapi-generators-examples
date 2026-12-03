import { os } from '@orpc/server'
import { RestoreFromSnapshotRequestSchema, RestoreFromSnapshotResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416RestoreFromSnapshot = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.RestoreFromSnapshot',
    description:
      '<p>Restores a directory using an existing directory snapshot.</p> <p>When you restore a directory from a snapshot, any changes made to the directory after the snapshot date are overwritten.</p> <p>This action returns as soon as the restore operation is initiated. You can monitor the progress of the restore operation by calling the <a>DescribeDirectories</a> operation with the directory identifier. When the <b>DirectoryDescription.Stage</b> value changes to <code>Active</code>, the restore operation is complete.</p>',
    successDescription: 'Success',
  })
  .input(RestoreFromSnapshotRequestSchema)
  .output(RestoreFromSnapshotResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
