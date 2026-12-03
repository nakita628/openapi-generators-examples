import { os } from '@orpc/server'
import { CreateDevEndpointRequestSchema, CreateDevEndpointResponseSchema } from '../components'

export const postXAmzTargetAWSGlueCreateDevEndpoint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.CreateDevEndpoint',
    description: 'Creates a new development endpoint.',
    successDescription: 'Success',
  })
  .input(CreateDevEndpointRequestSchema)
  .output(CreateDevEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
