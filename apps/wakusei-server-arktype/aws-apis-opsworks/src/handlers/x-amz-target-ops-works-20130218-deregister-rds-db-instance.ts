import { os } from '@orpc/server'
import { DeregisterRdsDbInstanceRequestSchema } from '../components'

export const postXAmzTargetOpsWorks20130218DeregisterRdsDbInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.DeregisterRdsDbInstance',
    description:
      '<p>Deregisters an Amazon RDS instance.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(DeregisterRdsDbInstanceRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
