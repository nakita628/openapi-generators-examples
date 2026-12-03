import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListUsersResponseSchema, OrganizationIdSchema } from '../components'

export const postXAmzTargetWorkMailServiceListUsers = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListUsers',
    description: "Returns summaries of the organization's users.",
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      OrganizationId: type(OrganizationIdSchema).and(
        type('unknown').describe(
          'The identifier for the organization under which the users exist.',
        ),
      ),
    }),
  )
  .output(ListUsersResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
