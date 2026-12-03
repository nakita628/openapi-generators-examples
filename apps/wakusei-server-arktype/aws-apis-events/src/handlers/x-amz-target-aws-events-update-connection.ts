import { os } from '@orpc/server'
import { UpdateConnectionRequestSchema, UpdateConnectionResponseSchema } from '../components'

export const postXAmzTargetAWSEventsUpdateConnection = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSEvents.UpdateConnection',
    description: 'Updates settings for a connection.',
    successDescription: 'Success',
  })
  .input(UpdateConnectionRequestSchema)
  .output(UpdateConnectionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
