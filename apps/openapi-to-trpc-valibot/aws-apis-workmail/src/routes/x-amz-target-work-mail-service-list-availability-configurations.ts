import { initTRPC, TRPCError } from '@trpc/server'
import * as v from 'valibot'
import { ListAvailabilityConfigurationsResponseSchema, OrganizationIdSchema } from '../components'

const t = initTRPC.create()

export const XAmzTargetWorkMailServiceListAvailabilityConfigurationsRouter = t.router({
  postXAmzTargetWorkMailServiceListAvailabilityConfigurations: t.procedure
    .input(
      v.object({
        MaxResults: v.optional(v.string()),
        NextToken: v.optional(v.string()),
        OrganizationId: v.intersect([
          OrganizationIdSchema,
          v.pipe(
            v.any(),
            v.description(
              "The WorkMail organization for which the <code>AvailabilityConfiguration</code>'s will be listed.",
            ),
          ),
        ]),
      }),
    )
    .output(ListAvailabilityConfigurationsResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
