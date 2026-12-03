import { os } from '@orpc/server'
import * as z from 'zod'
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
  .handler(async ({ input }) => { throw new Error('Not implemented') })
