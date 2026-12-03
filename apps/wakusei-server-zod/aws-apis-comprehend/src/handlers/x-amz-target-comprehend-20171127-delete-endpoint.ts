import { os } from '@orpc/server'
import { DeleteEndpointRequestSchema, DeleteEndpointResponseSchema } from '../components'

export const postXAmzTargetComprehend20171127DeleteEndpoint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Comprehend_20171127.DeleteEndpoint',
    description:
      'Deletes a model-specific endpoint for a previously-trained custom model. All endpoints must be deleted in order for the model to be deleted. For information about endpoints, see <a href="https://docs.aws.amazon.com/comprehend/latest/dg/manage-endpoints.html">Managing endpoints</a>.',
    successDescription: 'Success',
  })
  .input(DeleteEndpointRequestSchema)
  .output(DeleteEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
