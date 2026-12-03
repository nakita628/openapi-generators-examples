import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      IdentityStoreId: z.intersection(
        IdentityStoreIdSchema,
        z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
      ),
      MemberId: z.intersection(
        MemberIdSchema,
        z
          .any()
          .meta({
            description:
              'An object that contains the identifier of a group member. Setting the <code>UserID</code> field to the specific identifier for a user indicates that the user is a member of the group.',
          }),
      ),
    }),
  )
  .output(ListGroupMembershipsForMemberResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
