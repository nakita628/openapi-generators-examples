import { os } from '@orpc/server'
import { DeleteTapeArchiveInputSchema, DeleteTapeArchiveOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630DeleteTapeArchive = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.DeleteTapeArchive',
    description:
      'Deletes the specified virtual tape from the virtual tape shelf (VTS). This operation is only supported in the tape gateway type.',
    successDescription: 'Success',
  })
  .input(DeleteTapeArchiveInputSchema)
  .output(DeleteTapeArchiveOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
