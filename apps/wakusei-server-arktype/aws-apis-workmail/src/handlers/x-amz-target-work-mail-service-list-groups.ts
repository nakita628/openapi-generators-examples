import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListGroupsResponseSchema, OrganizationIdSchema } from '../components'

export const postXAmzTargetWorkMailServiceListGroups = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListGroups',
    description: "Returns summaries of the organization's groups.",
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      OrganizationId: type(OrganizationIdSchema).and(
        type('unknown').describe(
          'The identifier for the organization under which the groups exist.',
        ),
      ),
    }),
  )
  .output(ListGroupsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
