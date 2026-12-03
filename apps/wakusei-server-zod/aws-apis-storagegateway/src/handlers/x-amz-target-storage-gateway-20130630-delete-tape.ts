import { os } from '@orpc/server'
import { DeleteTapeInputSchema, DeleteTapeOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630DeleteTape = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.DeleteTape',
    description:
      'Deletes the specified virtual tape. This operation is only supported in the tape gateway type.',
    successDescription: 'Success',
  })
  .input(DeleteTapeInputSchema)
  .output(DeleteTapeOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
