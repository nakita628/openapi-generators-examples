import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListResourcesResponseSchema, OrganizationIdSchema } from '../components'

export const postXAmzTargetWorkMailServiceListResources = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListResources',
    description: "Returns summaries of the organization's resources.",
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      OrganizationId: type(OrganizationIdSchema).and(
        type('unknown').describe(
          'The identifier for the organization under which the resources exist.',
        ),
      ),
    }),
  )
  .output(ListResourcesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
