import { os } from '@orpc/server'
import * as z from 'zod'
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
    z.object({
      MaxResults: z.string().exactOptional(),
      NextToken: z.string().exactOptional(),
      AccountId: z.intersection(
        AccountIdSchema,
        z
          .any()
          .meta({
            description:
              'The account ID number of a delegated administrator account in the organization.',
          }),
      ),
    }),
  )
  .output(ListDelegatedServicesForAccountResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
