import { os } from '@orpc/server'
import { UpdateUserProfileRequestSchema } from '../components'

export const postXAmzTargetOpsWorks20130218UpdateUserProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.UpdateUserProfile',
    description:
      '<p>Updates a specified user profile.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(UpdateUserProfileRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
