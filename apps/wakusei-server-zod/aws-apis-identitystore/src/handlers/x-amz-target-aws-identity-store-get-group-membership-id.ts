import { os } from '@orpc/server'
import {
  GetGroupMembershipIdRequestSchema,
  GetGroupMembershipIdResponseSchema,
} from '../components'

export const postXAmzTargetAWSIdentityStoreGetGroupMembershipId = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIdentityStore.GetGroupMembershipId',
    description: 'Retrieves the <code>MembershipId</code> in an identity store.',
    successDescription: 'Success',
  })
  .input(GetGroupMembershipIdRequestSchema)
  .output(GetGroupMembershipIdResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
