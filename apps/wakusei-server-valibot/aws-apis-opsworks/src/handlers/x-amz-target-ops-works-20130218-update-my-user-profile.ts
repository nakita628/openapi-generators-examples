import { os } from '@orpc/server'
import { UpdateMyUserProfileRequestSchema } from '../components'

export const postXAmzTargetOpsWorks20130218UpdateMyUserProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.UpdateMyUserProfile',
    description:
      '<p>Updates a user\'s SSH public key.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have self-management enabled or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(UpdateMyUserProfileRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
