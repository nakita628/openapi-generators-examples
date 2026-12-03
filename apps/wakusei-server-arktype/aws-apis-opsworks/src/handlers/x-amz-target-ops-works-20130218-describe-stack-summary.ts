import { os } from '@orpc/server'
import { DescribeStackSummaryRequestSchema, DescribeStackSummaryResultSchema } from '../components'

export const postXAmzTargetOpsWorks20130218DescribeStackSummary = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.DescribeStackSummary',
    description:
      '<p>Describes the number of layers and apps in a specified stack, and the number of instances in each state, such as <code>running_setup</code> or <code>online</code>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(DescribeStackSummaryRequestSchema)
  .output(DescribeStackSummaryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
