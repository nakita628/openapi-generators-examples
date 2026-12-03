import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListImpersonationRolesResponseSchema, OrganizationIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListImpersonationRolesRouter = t.router({
  postXAmzTargetWorkMailServiceListImpersonationRoles: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        OrganizationId: v.intersect([
          OrganizationIdSchema,
          v.pipe(
            v.any(),
            v.description(
              'The WorkMail organization to which the listed impersonation roles belong.',
            ),
          ),
        ]),
      }),
    )
    .output(ListImpersonationRolesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
