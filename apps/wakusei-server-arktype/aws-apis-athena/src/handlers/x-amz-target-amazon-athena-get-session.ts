import { os } from '@orpc/server'
import { GetSessionRequestSchema, GetSessionResponseSchema } from '../components'

export const postXAmzTargetAmazonAthenaGetSession = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.GetSession',
    description:
      'Gets the full details of a previously created session, including the session status and configuration.',
    successDescription: 'Success',
  })
  .input(GetSessionRequestSchema)
  .output(GetSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
