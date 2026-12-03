import { os } from '@orpc/server'
import { CreateLocationEfsRequestSchema, CreateLocationEfsResponseSchema } from '../components'

export const postXAmzTargetFmrsServiceCreateLocationEfs = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=FmrsService.CreateLocationEfs',
    description:
      'Creates an endpoint for an Amazon EFS file system that DataSync can access for a transfer. For more information, see <a href="https://docs.aws.amazon.com/datasync/latest/userguide/create-efs-location.html">Creating a location for Amazon EFS</a>.',
    successDescription: 'Success',
  })
  .input(CreateLocationEfsRequestSchema)
  .output(CreateLocationEfsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
