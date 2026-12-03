import { os } from '@orpc/server'
import { GetSessionStatusRequestSchema, GetSessionStatusResponseSchema } from '../components'

export const postXAmzTargetAmazonAthenaGetSessionStatus = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.GetSessionStatus',
    description: 'Gets the current status of a session.',
    successDescription: 'Success',
  })
  .input(GetSessionStatusRequestSchema)
  .output(GetSessionStatusResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
