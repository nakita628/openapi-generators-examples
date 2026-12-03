import { os } from '@orpc/server'
import { StopSessionRequestSchema, StopSessionResponseSchema } from '../components'

export const postXAmzTargetAWSGlueStopSession = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.StopSession',
    description: 'Stops the session.',
    successDescription: 'Success',
  })
  .input(StopSessionRequestSchema)
  .output(StopSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
