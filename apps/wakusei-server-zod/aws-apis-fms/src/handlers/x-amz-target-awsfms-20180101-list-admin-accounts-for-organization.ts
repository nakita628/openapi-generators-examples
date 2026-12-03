import { os } from '@orpc/server'
import * as z from 'zod'
import { ListAdminAccountsForOrganizationResponseSchema } from '../components'

export const postXAmzTargetAWSFMS20180101ListAdminAccountsForOrganization = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.ListAdminAccountsForOrganization',
    description:
      "<p>Returns a <code>AdminAccounts</code> object that lists the Firewall Manager administrators within the organization that are onboarded to Firewall Manager by <a>AssociateAdminAccount</a>.</p> <p>This operation can be called only from the organization's management account.</p>",
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListAdminAccountsForOrganizationResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
