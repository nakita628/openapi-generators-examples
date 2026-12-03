import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListUsersResponseSchema, OrganizationIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListUsersRouter = t.router({
  postXAmzTargetWorkMailServiceListUsers: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        OrganizationId: z.intersection(
          OrganizationIdSchema,
          z
            .any()
            .meta({
              description: 'The identifier for the organization under which the users exist.',
            }),
        ),
      }),
    )
    .output(ListUsersResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
