import { os } from '@orpc/server'
import { type } from 'arktype'
import { AccountIdSchema, ListDelegatedServicesForAccountResponseSchema } from '../components'

export const postXAmzTargetAWSOrganizationsV20161128ListDelegatedServicesForAccount = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrganizationsV20161128.ListDelegatedServicesForAccount',
    description:
      "<p>List the Amazon Web Services services for which the specified account is a delegated administrator.</p> <p>This operation can be called only from the organization's management account or by a member account that is a delegated administrator for an Amazon Web Services service.</p>",
    successDescription: 'Success',
  })
  .input(
    type({
      'MaxResults?': type('string'),
      'NextToken?': type('string'),
      AccountId: type(AccountIdSchema).and(
        type('unknown').describe(
          'The account ID number of a delegated administrator account in the organization.',
        ),
      ),
    }),
  )
  .output(ListDelegatedServicesForAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
