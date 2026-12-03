import { os } from '@orpc/server'
import { DescribeAppsRequestSchema, DescribeAppsResultSchema } from '../components'

export const postXAmzTargetOpsWorks20130218DescribeApps = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.DescribeApps',
    description:
      '<p>Requests a description of a specified set of apps.</p> <note> <p>This call accepts only one resource-identifying parameter.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(DescribeAppsRequestSchema)
  .output(DescribeAppsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
