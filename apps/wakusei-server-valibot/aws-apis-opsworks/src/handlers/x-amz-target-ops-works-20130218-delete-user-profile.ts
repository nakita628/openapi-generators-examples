import { os } from '@orpc/server'
import { DeleteUserProfileRequestSchema } from '../components'

export const postXAmzTargetOpsWorks20130218DeleteUserProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.DeleteUserProfile',
    description:
      '<p>Deletes a user profile.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(DeleteUserProfileRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
