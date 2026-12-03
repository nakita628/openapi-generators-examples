import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListImpersonationRolesResponseSchema, OrganizationIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListImpersonationRolesRouter = t.router({
  postXAmzTargetWorkMailServiceListImpersonationRoles: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        OrganizationId: z.intersection(
          OrganizationIdSchema,
          z
            .any()
            .meta({
              description:
                'The WorkMail organization to which the listed impersonation roles belong.',
            }),
        ),
      }),
    )
    .output(ListImpersonationRolesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
