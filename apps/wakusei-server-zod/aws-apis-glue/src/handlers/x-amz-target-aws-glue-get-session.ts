import { os } from '@orpc/server'
import { GetSessionRequestSchema, GetSessionResponseSchema } from '../components'

export const postXAmzTargetAWSGlueGetSession = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSGlue.GetSession',
    description: 'Retrieves the session.',
    successDescription: 'Success',
  })
  .input(GetSessionRequestSchema)
  .output(GetSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
