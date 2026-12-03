import { os } from '@orpc/server'
import { PutAdminAccountRequestSchema } from '../components'

export const postXAmzTargetAWSFMS20180101PutAdminAccount = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.PutAdminAccount',
    description:
      'Creates or updates an Firewall Manager administrator account. The account must be a member of the organization that was onboarded to Firewall Manager by <a>AssociateAdminAccount</a>. Only the organization\'s management account can create an Firewall Manager administrator account. When you create an Firewall Manager administrator account, the service checks to see if the account is already a delegated administrator within Organizations. If the account isn\'t a delegated administrator, Firewall Manager calls Organizations to delegate the account within Organizations. For more information about administrator accounts within Organizations, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/orgs_manage_accounts.html">Managing the Amazon Web Services Accounts in Your Organization</a>.',
    successDescription: 'Success',
  })
  .input(PutAdminAccountRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
