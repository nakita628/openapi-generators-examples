import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListResourcesResponseSchema, OrganizationIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListResourcesRouter = t.router({
  postXAmzTargetWorkMailServiceListResources: t.procedure
    .input(
      z.object({
        MaxResults: z.string().exactOptional(),
        NextToken: z.string().exactOptional(),
        OrganizationId: z.intersection(
          OrganizationIdSchema,
          z
            .any()
            .meta({
              description: 'The identifier for the organization under which the resources exist.',
            }),
        ),
      }),
    )
    .output(ListResourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
