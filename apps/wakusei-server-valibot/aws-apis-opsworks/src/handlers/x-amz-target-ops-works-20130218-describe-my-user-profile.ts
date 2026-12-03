import { os } from '@orpc/server'
import { DescribeMyUserProfileResultSchema } from '../components'

export const postXAmzTargetOpsWorks20130218DescribeMyUserProfile = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.DescribeMyUserProfile',
    description:
      '<p>Describes a user\'s SSH information.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have self-management enabled or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .output(DescribeMyUserProfileResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
