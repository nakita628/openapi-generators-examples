import { os } from '@orpc/server'
import { type } from 'arktype'
import { ListAdminAccountsForOrganizationResponseSchema } from '../components'

export const postXAmzTargetAWSFMS20180101ListAdminAccountsForOrganization = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization',
    description:
      "<p>Returns a <code>AdminAccounts</code> object that lists the Firewall Manager administrators within the organization that are onboarded to Firewall Manager by <a>AssociateAdminAccount</a>.</p> <p>This operation can be called only from the organization's management account.</p>",
    successDescription: 'Success',
  })
  .input(type({ 'MaxResults?': type('string'), 'NextToken?': type('string') }))
  .output(ListAdminAccountsForOrganizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
