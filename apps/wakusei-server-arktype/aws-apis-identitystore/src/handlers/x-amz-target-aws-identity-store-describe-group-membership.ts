import { os } from '@orpc/server'
import {
  DescribeGroupMembershipRequestSchema,
  DescribeGroupMembershipResponseSchema,
} from '../components'

export const postXAmzTargetAWSIdentityStoreDescribeGroupMembership = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIdentityStore.DescribeGroupMembership',
    description:
      'Retrieves membership metadata and attributes from <code>MembershipId</code> in an identity store.',
    successDescription: 'Success',
  })
  .input(DescribeGroupMembershipRequestSchema)
  .output(DescribeGroupMembershipResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
