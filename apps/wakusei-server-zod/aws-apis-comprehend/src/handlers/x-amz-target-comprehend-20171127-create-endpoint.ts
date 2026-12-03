import { os } from '@orpc/server'
import { CreateEndpointRequestSchema, CreateEndpointResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127CreateEndpoint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.CreateEndpoint',
    description:
      'Creates a model-specific endpoint for synchronous inference for a previously trained custom model For information about endpoints, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/manage-endpoints.html">Managing endpoints</a>.',
    successDescription: 'Success',
  })
  .input(CreateEndpointRequestSchema)
  .output(CreateEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
