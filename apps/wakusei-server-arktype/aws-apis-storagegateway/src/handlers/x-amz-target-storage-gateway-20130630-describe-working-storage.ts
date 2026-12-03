import { os } from '@orpc/server'
import {
  DescribeWorkingStorageInputSchema,
  DescribeWorkingStorageOutputSchema,
} from '../components'

export const postXAmzTargetStorageGateway20130630DescribeWorkingStorage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.DescribeWorkingStorage',
    description:
      '<p>Returns information about the working storage of a gateway. This operation is only supported in the stored volumes gateway type. This operation is deprecated in cached volumes API version (20120630). Use DescribeUploadBuffer instead.</p> <note> <p>Working storage is also referred to as upload buffer. You can also use the DescribeUploadBuffer operation to add upload buffer to a stored volume gateway.</p> </note> <p>The response includes disk IDs that are configured as working storage, and it includes the amount of working storage allocated and used.</p>',
    successDescription: 'Success',
  })
  .input(DescribeWorkingStorageInputSchema)
  .output(DescribeWorkingStorageOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
