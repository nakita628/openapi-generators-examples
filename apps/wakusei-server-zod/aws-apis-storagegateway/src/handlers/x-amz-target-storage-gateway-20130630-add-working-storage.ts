import { os } from '@orpc/server'
import { AddWorkingStorageInputSchema, AddWorkingStorageOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630AddWorkingStorage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.AddWorkingStorage',
    description:
      '<p>Configures one or more gateway local disks as working storage for a gateway. This operation is only supported in the stored volume gateway type. This operation is deprecated in cached volume API version 20120630. Use <a>AddUploadBuffer</a> instead.</p> <note> <p>Working storage is also referred to as upload buffer. You can also use the <a>AddUploadBuffer</a> operation to add upload buffer to a stored volume gateway.</p> </note> <p>In the request, you specify the gateway Amazon Resource Name (ARN) to which you want to add working storage, and one or more disk IDs that you want to configure as working storage.</p>',
    successDescription: 'Success',
  })
  .input(AddWorkingStorageInputSchema)
  .output(AddWorkingStorageOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
