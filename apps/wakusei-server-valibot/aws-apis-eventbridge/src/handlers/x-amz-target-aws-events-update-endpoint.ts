import { os } from '@orpc/server'
import { UpdateEndpointRequestSchema, UpdateEndpointResponseSchema } from '../components'

export const postXAmzTargetAWSEventsUpdateEndpoint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.UpdateEndpoint',
    description:
      'Update an existing endpoint. For more information about global endpoints, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-global-endpoints.html">Making applications Regional-fault tolerant with global endpoints and event replication</a> in the Amazon EventBridge User Guide..',
    successDescription: 'Success',
  })
  .input(UpdateEndpointRequestSchema)
  .output(UpdateEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
