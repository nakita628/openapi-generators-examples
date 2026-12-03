import { os } from '@orpc/server'
import { ListEndpointsRequestSchema, ListEndpointsResponseSchema } from '../components'

export const postXAmzTargetAWSEventsListEndpoints = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.ListEndpoints',
    description:
      'List the global endpoints associated with this account. For more information about global endpoints, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-global-endpoints.html">Making applications Regional-fault tolerant with global endpoints and event replication</a> in the Amazon EventBridge User Guide..',
    successDescription: 'Success',
  })
  .input(ListEndpointsRequestSchema)
  .output(ListEndpointsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
