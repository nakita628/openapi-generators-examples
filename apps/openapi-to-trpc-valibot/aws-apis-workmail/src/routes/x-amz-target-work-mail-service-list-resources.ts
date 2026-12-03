import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListResourcesResponseSchema, OrganizationIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListResourcesRouter = t.router({
  postXAmzTargetWorkMailServiceListResources: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        OrganizationId: v.intersect([
          OrganizationIdSchema,
          v.pipe(
            v.any(),
            v.description('The identifier for the organization under which the resources exist.'),
          ),
        ]),
      }),
    )
    .output(ListResourcesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
