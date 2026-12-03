import { os } from '@orpc/server'
import {
  DiscoverPollEndpointRequestSchema,
  DiscoverPollEndpointResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113DiscoverPollEndpoint = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.DiscoverPollEndpoint',
    description:
      '<note> <p>This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent.</p> </note> <p>Returns an endpoint for the Amazon ECS agent to poll for updates.</p>',
    successDescription: 'Success',
  })
  .input(DiscoverPollEndpointRequestSchema)
  .output(DiscoverPollEndpointResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
