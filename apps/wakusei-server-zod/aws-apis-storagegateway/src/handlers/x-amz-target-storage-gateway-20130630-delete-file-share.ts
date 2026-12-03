import { os } from '@orpc/server'
import { DeleteFileShareInputSchema, DeleteFileShareOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630DeleteFileShare = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.DeleteFileShare',
    description:
      'Deletes a file share from an S3 File Gateway. This operation is only supported for S3 File Gateways.',
    successDescription: 'Success',
  })
  .input(DeleteFileShareInputSchema)
  .output(DeleteFileShareOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
