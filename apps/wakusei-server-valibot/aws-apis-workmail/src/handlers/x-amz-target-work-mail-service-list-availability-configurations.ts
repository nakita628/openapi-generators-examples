import { os } from '@orpc/server'
import * as v from 'valibot'
import { ListAvailabilityConfigurationsResponseSchema, OrganizationIdSchema } from '../components'

export const postXAmzTargetWorkMailServiceListAvailabilityConfigurations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListAvailabilityConfigurations',
    description:
      "List all the <code>AvailabilityConfiguration</code>'s for the given WorkMail organization.",
    successDescription: 'Success',
  })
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
