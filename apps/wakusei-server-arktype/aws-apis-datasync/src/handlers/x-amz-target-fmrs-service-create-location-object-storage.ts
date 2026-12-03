import { os } from '@orpc/server'
import {
  CreateLocationObjectStorageRequestSchema,
  CreateLocationObjectStorageResponseSchema,
} from '../components'

export const postXAmzTargetFmrsServiceCreateLocationObjectStorage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.CreateLocationObjectStorage',
    description:
      'Creates an endpoint for an object storage system that DataSync can access for a transfer. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-object-location.html">Creating a location for object storage</a>.',
    successDescription: 'Success',
  })
  .input(CreateLocationObjectStorageRequestSchema)
  .output(CreateLocationObjectStorageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
