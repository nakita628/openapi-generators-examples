import { os } from '@orpc/server'
import { UpdateAppRequestSchema } from '../components'

export const postXAmzTargetOpsWorks20130218UpdateApp = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.UpdateApp',
    description:
      '<p>Updates a specified app.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Deploy or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(UpdateAppRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
