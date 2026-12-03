import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  IdentityStoreIdSchema,
  ListGroupMembershipsResponseSchema,
  ResourceIdSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetAWSIdentityStoreListGroupMembershipsRouter = t.router({
  postXAmzTargetAWSIdentityStoreListGroupMemberships: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        IdentityStoreId: z.intersection(
          IdentityStoreIdSchema,
          z.any().meta({ description: 'The globally unique identifier for the identity store.' }),
        ),
        GroupId: z.intersection(
          ResourceIdSchema,
          z.any().meta({ description: 'The identifier for a group in the identity store.' }),
        ),
      }),
    )
    .output(ListGroupMembershipsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
