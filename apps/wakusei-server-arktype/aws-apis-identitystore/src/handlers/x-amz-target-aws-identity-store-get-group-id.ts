import { os } from '@orpc/server'
import { GetGroupIdRequestSchema, GetGroupIdResponseSchema } from '../components'

export const postXAmzTargetAWSIdentityStoreGetGroupId = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIdentityStore.GetGroupId',
    description: 'Retrieves <code>GroupId</code> in an identity store.',
    successDescription: 'Success',
  })
  .input(GetGroupIdRequestSchema)
  .output(GetGroupIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
