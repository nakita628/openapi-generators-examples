import { os } from '@orpc/server'
import {
  SubmitAttachmentStateChangesRequestSchema,
  SubmitAttachmentStateChangesResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerServiceV20141113SubmitAttachmentStateChanges = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerServiceV20141113.SubmitAttachmentStateChanges',
    description:
      '<note> <p>This action is only used by the Amazon ECS agent, and it is not intended for use outside of the agent.</p> </note> <p>Sent to acknowledge that an attachment changed states.</p>',
    successDescription: 'Success',
  })
  .input(SubmitAttachmentStateChangesRequestSchema)
  .output(SubmitAttachmentStateChangesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
