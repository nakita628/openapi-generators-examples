import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListGroupsResponseSchema, OrganizationIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListGroupsRouter = t.router({
  postXAmzTargetWorkMailServiceListGroups: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        OrganizationId: v.intersect([
          OrganizationIdSchema,
          v.pipe(
            v.any(),
            v.description('The identifier for the organization under which the groups exist.'),
          ),
        ]),
      }),
    )
    .output(ListGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
