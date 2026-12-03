import { os } from '@orpc/server'
import { type } from 'arktype'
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
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      OrganizationId: type(OrganizationIdSchema).and(
        type('unknown').describe(
          "The WorkMail organization for which the <code>AvailabilityConfiguration</code>'s will be listed.",
        ),
      ),
    }),
  )
  .output(ListAvailabilityConfigurationsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
