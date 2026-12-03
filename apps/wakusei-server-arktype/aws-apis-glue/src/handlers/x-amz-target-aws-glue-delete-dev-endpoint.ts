import { os } from '@orpc/server'
import { DeleteDevEndpointRequestSchema, DeleteDevEndpointResponseSchema } from '../components'

export const postXAmzTargetAWSGlueDeleteDevEndpoint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.DeleteDevEndpoint',
    description: 'Deletes a specified development endpoint.',
    successDescription: 'Success',
  })
  .input(DeleteDevEndpointRequestSchema)
  .output(DeleteDevEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
