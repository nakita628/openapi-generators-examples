import { os } from '@orpc/server'
import { DeleteSnapshotRequestSchema, DeleteSnapshotResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416DeleteSnapshot = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.DeleteSnapshot',
    description: 'Deletes a directory snapshot.',
    successDescription: 'Success',
  })
  .input(DeleteSnapshotRequestSchema)
  .output(DeleteSnapshotResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
