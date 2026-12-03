import { os } from '@orpc/server'
import { AssociateAdminAccountRequestSchema } from '../components'

export const postXAmzTargetAWSFMS20180101AssociateAdminAccount = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.AssociateAdminAccount',
    description:
      '<p>Sets a Firewall Manager default administrator account. The Firewall Manager default administrator account can manage third-party firewalls and has full administrative scope that allows administration of all policy types, accounts, organizational units, and Regions. This account must be a member account of the organization in Organizations whose resources you want to protect.</p> <p>For information about working with Firewall Manager administrator accounts, see <a href="https://docs.aws.amazon.com/organizations/latest/userguide/fms-administrators.html">Managing Firewall Manager administrators</a> in the <i>Firewall Manager Developer Guide</i>.</p>',
    successDescription: 'Success',
  })
  .input(AssociateAdminAccountRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
