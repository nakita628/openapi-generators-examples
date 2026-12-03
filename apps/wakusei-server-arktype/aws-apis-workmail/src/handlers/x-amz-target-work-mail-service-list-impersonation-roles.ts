import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListImpersonationRolesResponseSchema, OrganizationIdSchema } from '../components'

export const postXAmzTargetWorkMailServiceListImpersonationRoles = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListImpersonationRoles',
    description: 'Lists all the impersonation roles for the given WorkMail organization.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      OrganizationId: type(OrganizationIdSchema).and(
        type('unknown').describe(
          'The WorkMail organization to which the listed impersonation roles belong.',
        ),
      ),
    }),
  )
  .output(ListImpersonationRolesResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
