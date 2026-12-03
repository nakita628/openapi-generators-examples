import { os } from '@orpc/server'
import { DeleteEndpointRequestSchema, DeleteEndpointResponseSchema } from '../components'

export const postXAmzTargetAWSEventsDeleteEndpoint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.DeleteEndpoint',
    description:
      'Delete an existing global endpoint. For more information about global endpoints, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-global-endpoints.html">Making applications Regional-fault tolerant with global endpoints and event replication</a> in the Amazon EventBridge User Guide.',
    successDescription: 'Success',
  })
  .input(DeleteEndpointRequestSchema)
  .output(DeleteEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
