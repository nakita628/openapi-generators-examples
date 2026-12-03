import { os } from '@orpc/server'
import { DescribeUploadBufferInputSchema, DescribeUploadBufferOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630DescribeUploadBuffer = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.DescribeUploadBuffer',
    description:
      '<p>Returns information about the upload buffer of a gateway. This operation is supported for the stored volume, cached volume, and tape gateway types.</p> <p>The response includes disk IDs that are configured as upload buffer space, and it includes the amount of upload buffer space allocated and used.</p>',
    successDescription: 'Success',
  })
  .input(DescribeUploadBufferInputSchema)
  .output(DescribeUploadBufferOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
