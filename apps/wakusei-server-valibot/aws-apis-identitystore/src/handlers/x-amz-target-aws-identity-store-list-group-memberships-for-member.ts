import { os } from '@orpc/server'
import * as v from 'valibot'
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
    v.object({
      MaxResults: v.optional(v.string()),
      NextToken: v.optional(v.string()),
      IdentityStoreId: v.intersect([
        IdentityStoreIdSchema,
        v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
      ]),
      MemberId: v.intersect([
        MemberIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.',
          ),
        ),
      ]),
    }),
  )
  .output(ListGroupMembershipsForMemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
