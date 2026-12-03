import { os } from '@orpc/server'
import { DeregisterInstanceRequestSchema } from '../components'

export const postXAmzTargetOpsWorks20130218DeregisterInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.DeregisterInstance',
    description:
      '<p>Deregister a registered Amazon EC2 or on-premises instance. This action removes the instance from the stack and returns it to your control. This action cannot be used with instances that were created with AWS OpsWorks Stacks.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(DeregisterInstanceRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
