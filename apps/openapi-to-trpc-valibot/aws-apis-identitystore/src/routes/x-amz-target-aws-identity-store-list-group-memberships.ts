import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  IdentityStoreIdSchema,
  ListGroupMembershipsResponseSchema,
  ResourceIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreListGroupMembershipsRouter = t.router({
  postXAmzTargetAWSIdentityStoreListGroupMemberships: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        IdentityStoreId: v.intersect([
          IdentityStoreIdSchema,
          v.pipe(v.any(), v.description('The globally unique identifier for the identity store.')),
        ]),
        GroupId: v.intersect([
          ResourceIdSchema,
          v.pipe(v.any(), v.description('The identifier for a group in the identity store.')),
        ]),
      }),
    )
    .output(ListGroupMembershipsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
