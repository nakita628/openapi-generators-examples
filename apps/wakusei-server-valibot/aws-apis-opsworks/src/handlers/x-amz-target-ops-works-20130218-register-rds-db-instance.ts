import { os } from '@orpc/server'
import { RegisterRdsDbInstanceRequestSchema } from '../components'

export const postXAmzTargetOpsWorks20130218RegisterRdsDbInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.RegisterRdsDbInstance',
    description:
      '<p>Registers an Amazon RDS instance with a stack.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(RegisterRdsDbInstanceRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
