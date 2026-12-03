import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import {
  ListGroupMembersResponseSchema,
  OrganizationIdSchema,
  WorkMailIdentifierSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListGroupMembersRouter = t.router({
  postXAmzTargetWorkMailServiceListGroupMembers: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        OrganizationId: v.intersect([
          OrganizationIdSchema,
          v.pipe(
            v.any(),
            v.description('The identifier for the organization under which the group exists.'),
          ),
        ]),
        GroupId: v.intersect([
          WorkMailIdentifierSchema,
          v.pipe(
            v.any(),
            v.description(
              'The identifier for the group to which the members (users or groups) are associated.',
            ),
          ),
        ]),
      }),
    )
    .output(ListGroupMembersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
