import { os } from '@orpc/server'
import { DescribeRaidArraysRequestSchema, DescribeRaidArraysResultSchema } from '../components'

export const postXAmzTargetOpsWorks20130218DescribeRaidArrays = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.DescribeRaidArrays',
    description:
      '<p>Describe an instance\'s RAID arrays.</p> <note> <p>This call accepts only one resource-identifying parameter.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(DescribeRaidArraysRequestSchema)
  .output(DescribeRaidArraysResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
