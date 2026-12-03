import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListMailDomainsResponseSchema, OrganizationIdSchema } from '../components'

export const postXAmzTargetWorkMailServiceListMailDomains = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=WorkMailService.ListMailDomains',
    description: 'Lists the mail domains in a given WorkMail organization.',
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      OrganizationId: type(OrganizationIdSchema).and(
        type('unknown').describe('The WorkMail organization for which to list domains.'),
      ),
    }),
  )
  .output(ListMailDomainsResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
