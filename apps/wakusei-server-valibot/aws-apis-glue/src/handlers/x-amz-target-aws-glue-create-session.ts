import { os } from '@orpc/server'
import { CreateSessionRequestSchema, CreateSessionResponseSchema } from '../components'

export const postXAmzTargetAWSGlueCreateSession = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.CreateSession',
    description: 'Creates a new session.',
    successDescription: 'Success',
  })
  .input(CreateSessionRequestSchema)
  .output(CreateSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
