import { os } from '@orpc/server'
import { CreateContainerInputSchema, CreateContainerOutputSchema } from '../components'

export const postXAmzTargetMediaStore20170901CreateContainer = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=MediaStore_20170901.CreateContainer',
    description:
      'Creates a storage container to hold objects. A container is similar to a bucket in the Amazon S3 service.',
    successDescription: 'Success',
  })
  .input(CreateContainerInputSchema)
  .output(CreateContainerOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
