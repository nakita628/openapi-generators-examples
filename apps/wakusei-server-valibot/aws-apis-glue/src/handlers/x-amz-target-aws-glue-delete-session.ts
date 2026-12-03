import { os } from '@orpc/server'
import { DeleteSessionRequestSchema, DeleteSessionResponseSchema } from '../components'

export const postXAmzTargetAWSGlueDeleteSession = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.DeleteSession',
    description: 'Deletes the session.',
    successDescription: 'Success',
  })
  .input(DeleteSessionRequestSchema)
  .output(DeleteSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
