import { os } from '@orpc/server'
import { UpdateDevEndpointRequestSchema, UpdateDevEndpointResponseSchema } from '../components'

export const postXAmzTargetAWSGlueUpdateDevEndpoint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.UpdateDevEndpoint',
    description: 'Updates a specified development endpoint.',
    successDescription: 'Success',
  })
  .input(UpdateDevEndpointRequestSchema)
  .output(UpdateDevEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
