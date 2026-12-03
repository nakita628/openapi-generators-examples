import { os } from '@orpc/server'
import {
  DeleteGroupMembershipRequestSchema,
  DeleteGroupMembershipResponseSchema,
} from '../components'

export const postXAmzTargetAWSIdentityStoreDeleteGroupMembership = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIdentityStore.DeleteGroupMembership',
    description: 'Delete a membership within a group given <code>MembershipId</code>.',
    successDescription: 'Success',
  })
  .input(DeleteGroupMembershipRequestSchema)
  .output(DeleteGroupMembershipResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
