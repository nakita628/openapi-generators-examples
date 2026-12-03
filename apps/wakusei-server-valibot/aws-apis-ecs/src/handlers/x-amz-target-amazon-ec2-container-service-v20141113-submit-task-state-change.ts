import { os } from '@orpc/server'
import {
  SubmitTaskStateChangeRequestSchema,
  SubmitTaskStateChangeResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113SubmitTaskStateChange = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.SubmitTaskStateChange',
    description:
      '<note> <p>This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent.</p> </note> <p>Sent to acknowledge that a task changed states.</p>',
    successDescription: 'Success',
  })
  .input(SubmitTaskStateChangeRequestSchema)
  .output(SubmitTaskStateChangeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
