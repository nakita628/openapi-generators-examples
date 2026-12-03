import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListGroupMembersResponseSchema,
  OrganizationIdSchema,
  WorkMailIdentifierSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListGroupMembersRouter = t.router({
  postXAmzTargetWorkMailServiceListGroupMembers: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        OrganizationId: z.intersection(
          OrganizationIdSchema,
          z
            .any()
            .meta({
              description: 'The identifier for the organization under which the group exists.',
            }),
        ),
        GroupId: z.intersection(
          WorkMailIdentifierSchema,
          z
            .any()
            .meta({
              description:
                'The identifier for the group to which the members (users or groups) are associated.',
            }),
        ),
      }),
    )
    .output(ListGroupMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
