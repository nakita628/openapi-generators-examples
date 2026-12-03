import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListGroupsResponseSchema, OrganizationIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListGroupsRouter = t.router({
  postXAmzTargetWorkMailServiceListGroups: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        OrganizationId: z.intersection(
          OrganizationIdSchema,
          z
            .any()
            .meta({
              description: 'The identifier for the organization under which the groups exist.',
            }),
        ),
      }),
    )
    .output(ListGroupsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
