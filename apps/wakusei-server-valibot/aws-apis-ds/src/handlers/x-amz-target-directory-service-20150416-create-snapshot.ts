import { os } from '@orpc/server'
import { CreateSnapshotRequestSchema, CreateSnapshotResultSchema } from '../components'

export const postXAmzTargetDirectoryService20150416CreateSnapshot = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DirectoryService_20150416.CreateSnapshot',
    description:
      '<p>Creates a snapshot of a Simple AD or Microsoft AD directory in the Amazon Web Services cloud.</p> <note> <p>You cannot take snapshots of AD Connector directories.</p> </note>',
    successDescription: 'Success',
  })
  .input(CreateSnapshotRequestSchema)
  .output(CreateSnapshotResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
