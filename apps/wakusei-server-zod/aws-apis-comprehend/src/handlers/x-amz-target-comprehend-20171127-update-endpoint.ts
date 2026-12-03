import { os } from '@orpc/server'
import { UpdateEndpointRequestSchema, UpdateEndpointResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127UpdateEndpoint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.UpdateEndpoint',
    description:
      'Updates information about the specified endpoint. For information about endpoints, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/manage-endpoints.html">Managing endpoints</a>.',
    successDescription: 'Success',
  })
  .input(UpdateEndpointRequestSchema)
  .output(UpdateEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
