import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  IdentityStoreIdSchema,
  ListGroupMembershipsForMemberResponseSchema,
  MemberIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreListGroupMembershipsForMemberRouter = t.router({
  postXAmzTargetAWSIdentityStoreListGroupMembershipsForMember: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
