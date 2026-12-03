import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IdentityStoreIdSchema,
  ListGroupMembershipsForMemberResponseSchema,
  MemberIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreListGroupMembershipsForMemberRouter = t.router({
  postXAmzTargetAWSIdentityStoreListGroupMembershipsForMember: t.procedure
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
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
