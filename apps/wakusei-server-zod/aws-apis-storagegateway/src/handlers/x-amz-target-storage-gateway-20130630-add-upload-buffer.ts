import { os } from '@orpc/server'
import { AddUploadBufferInputSchema, AddUploadBufferOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630AddUploadBuffer = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.AddUploadBuffer',
    description:
      '<p>Configures one or more gateway local disks as upload buffer for a specified gateway. This operation is supported for the stored volume, cached volume, and tape gateway types.</p> <p>In the request, you specify the gateway Amazon Resource Name (ARN) to which you want to add upload buffer, and one or more disk IDs that you want to configure as upload buffer.</p>',
    successDescription: 'Success',
  })
  .input(AddUploadBufferInputSchema)
  .output(AddUploadBufferOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
