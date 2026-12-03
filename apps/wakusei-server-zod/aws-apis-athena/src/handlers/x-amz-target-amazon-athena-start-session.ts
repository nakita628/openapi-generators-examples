import { os } from '@orpc/server'
import { StartSessionRequestSchema, StartSessionResponseSchema } from '../components'

export const postXAmzTargetAmazonAthenaStartSession = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.StartSession',
    description:
      'Creates a session for running calculations within a workgroup. The session is ready when it reaches an <code>IDLE</code> state.',
    successDescription: 'Success',
  })
  .input(StartSessionRequestSchema)
  .output(StartSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
