import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  IdentityStoreIdSchema,
  ListGroupMembershipsForMemberResponseSchema,
  MemberIdSchema,
} from '../components'

export const postXAmzTargetAWSIdentityStoreListGroupMembershipsForMember = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIdentityStore.ListGroupMembershipsForMember',
    description:
      'For the specified member in the specified identity store, returns the list of all <code>GroupMembership</code> objects and returns results in paginated form.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      IdentityStoreId: type(IdentityStoreIdSchema).and(
        type('unknown').describe('The globally unique identifier for the identity store.'),
      ),
      MemberId: type(MemberIdSchema).and(
        type('unknown').describe(
          'An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.',
        ),
      ),
    }),
  )
  .output(ListGroupMembershipsForMemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
