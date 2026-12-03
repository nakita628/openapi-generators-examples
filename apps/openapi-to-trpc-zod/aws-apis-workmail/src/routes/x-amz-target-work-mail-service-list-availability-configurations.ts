import { initTRPC, TRPCError } from '@trpc/server'
import * as z from 'zod'
import { ListAvailabilityConfigurationsResponseSchema, OrganizationIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListAvailabilityConfigurationsRouter = t.router({
  postXAmzTargetWorkMailServiceListAvailabilityConfigurations: t.procedure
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
                "The WorkMail organization for which the <code>AvailabilityConfiguration</code>'s will be listed.",
            }),
        ),
      }),
    )
    .output(ListAvailabilityConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
