import { os } from '@orpc/server'
import { GetUserIdRequestSchema, GetUserIdResponseSchema } from '../components'

export const postXAmzTargetAWSIdentityStoreGetUserId = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIdentityStore.GetUserId',
    description: 'Retrieves the <code>UserId</code> in an identity store.',
    successDescription: 'Success',
  })
  .input(GetUserIdRequestSchema)
  .output(GetUserIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
