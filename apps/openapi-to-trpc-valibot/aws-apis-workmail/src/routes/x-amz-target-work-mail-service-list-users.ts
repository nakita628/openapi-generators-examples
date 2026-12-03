import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListUsersResponseSchema, OrganizationIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListUsersRouter = t.router({
  postXAmzTargetWorkMailServiceListUsers: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        OrganizationId: v.intersect([
          OrganizationIdSchema,
          v.pipe(
            v.any(),
            v.description('The identifier for the organization under which the users exist.'),
          ),
        ]),
      }),
    )
    .output(ListUsersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
