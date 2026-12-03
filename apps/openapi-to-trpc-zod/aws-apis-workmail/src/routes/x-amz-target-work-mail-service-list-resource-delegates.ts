import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import {
  ListResourceDelegatesResponseSchema,
  OrganizationIdSchema,
  WorkMailIdentifierSchema,
} from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListResourceDelegatesRouter = t.router({
  postXAmzTargetWorkMailServiceListResourceDelegates: t.procedure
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
                'The identifier for the organization that contains the resource for which delegates are listed.',
            }),
        ),
        ResourceId: z.intersection(
          WorkMailIdentifierSchema,
          z
            .any()
            .meta({ description: 'The identifier for the resource whose delegates are listed.' }),
        ),
      }),
    )
    .output(ListResourceDelegatesResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
