import { os } from '@orpc/server'
import { DescribeEndpointRequestSchema, DescribeEndpointResponseSchema } from '../components'

export const postXAmzTargetAWSEventsDescribeEndpoint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.DescribeEndpoint',
    description:
      'Get the information about an existing global endpoint. For more information about global endpoints, see <a href="https://docs.aws.amazon.com/eventbridge/latest/userguide/eb-global-endpoints.html">Making applications Regional-fault tolerant with global endpoints and event replication</a> in the Amazon EventBridge User Guide..',
    successDescription: 'Success',
  })
  .input(DescribeEndpointRequestSchema)
  .output(DescribeEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
