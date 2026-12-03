import { os } from '@orpc/server'
import {
  UpdateLocationObjectStorageRequestSchema,
  UpdateLocationObjectStorageResponseSchema,
} from '../components'

export const postXAmzTargetFmrsServiceUpdateLocationObjectStorage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.UpdateLocationObjectStorage',
    description:
      'Updates some parameters of an existing object storage location that DataSync accesses for a transfer. For information about creating a self-managed object storage location, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-object-location.html">Creating a location for object storage</a>.',
    successDescription: 'Success',
  })
  .input(UpdateLocationObjectStorageRequestSchema)
  .output(UpdateLocationObjectStorageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
