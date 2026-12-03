import { os } from '@orpc/server'
import {
  SubmitContainerStateChangeRequestSchema,
  SubmitContainerStateChangeResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113SubmitContainerStateChange = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.SubmitContainerStateChange',
    description:
      '<note> <p>This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent.</p> </note> <p>Sent to acknowledge that a container changed states.</p>',
    successDescription: 'Success',
  })
  .input(SubmitContainerStateChangeRequestSchema)
  .output(SubmitContainerStateChangeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
