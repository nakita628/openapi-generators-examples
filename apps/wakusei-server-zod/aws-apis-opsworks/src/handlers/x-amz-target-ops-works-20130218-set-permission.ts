import { os } from '@orpc/server'
import { SetPermissionRequestSchema } from '../components'

export const postXAmzTargetOpsWorks20130218SetPermission = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.SetPermission',
    description:
      '<p>Specifies a user\'s permissions. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingsecurity.html">Security and Permissions</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(SetPermissionRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
