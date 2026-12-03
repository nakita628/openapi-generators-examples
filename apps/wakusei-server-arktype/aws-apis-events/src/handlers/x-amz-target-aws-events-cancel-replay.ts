import { os } from '@orpc/server'
import { CancelReplayRequestSchema, CancelReplayResponseSchema } from '../components'

export const postXAmzTargetAWSEventsCancelReplay = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.CancelReplay',
    description: 'Cancels the specified replay.',
    successDescription: 'Success',
  })
  .input(CancelReplayRequestSchema)
  .output(CancelReplayResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
