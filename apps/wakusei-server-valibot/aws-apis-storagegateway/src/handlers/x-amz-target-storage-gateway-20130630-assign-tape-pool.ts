import { os } from '@orpc/server'
import { AssignTapePoolInputSchema, AssignTapePoolOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630AssignTapePool = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.AssignTapePool',
    description:
      'Assigns a tape to a tape pool for archiving. The tape assigned to a pool is archived in the S3 storage class that is associated with the pool. When you use your backup application to eject the tape, the tape is archived directly into the S3 storage class (S3 Glacier or S3 Glacier Deep Archive) that corresponds to the pool.',
    successDescription: 'Success',
  })
  .input(AssignTapePoolInputSchema)
  .output(AssignTapePoolOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
