import { os } from '@orpc/server'
import { DescribePermissionsRequestSchema, DescribePermissionsResultSchema } from '../components'

export const postXAmzTargetOpsWorks20130218DescribePermissions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.DescribePermissions',
    description:
      '<p>Describes the permissions for a specified stack.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(DescribePermissionsRequestSchema)
  .output(DescribePermissionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
