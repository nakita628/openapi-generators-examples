import { os } from '@orpc/server'
import {
  CreateGroupMembershipRequestSchema,
  CreateGroupMembershipResponseSchema,
} from '../components'

export const postXAmzTargetAWSIdentityStoreCreateGroupMembership = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIdentityStore.CreateGroupMembership',
    description:
      'Creates a relationship between a member and a group. The following identifiers must be specified: <code>GroupId</code>, <code>IdentityStoreId</code>, and <code>MemberId</code>.',
    successDescription: 'Success',
  })
  .input(CreateGroupMembershipRequestSchema)
  .output(CreateGroupMembershipResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
