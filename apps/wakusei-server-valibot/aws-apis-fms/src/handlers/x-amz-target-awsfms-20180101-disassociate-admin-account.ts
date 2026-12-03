import { os } from '@orpc/server'
import { DisassociateAdminAccountRequestSchema } from '../components'

export const postXAmzTargetAWSFMS20180101DisassociateAdminAccount = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSFMS_20180101.DisassociateAdminAccount',
    description:
      '<p>Disassociates an Firewall Manager administrator account. To set a different account as an Firewall Manager administrator, submit a <a>PutAdminAccount</a> request. To set an account as a default administrator account, you must submit an <a>AssociateAdminAccount</a> request.</p> <p>Disassociation of the default administrator account follows the first in, last out principle. If you are the default administrator, all Firewall Manager administrators within the organization must first disassociate their accounts before you can disassociate your account.</p>',
    successDescription: 'Success',
  })
  .input(DisassociateAdminAccountRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
