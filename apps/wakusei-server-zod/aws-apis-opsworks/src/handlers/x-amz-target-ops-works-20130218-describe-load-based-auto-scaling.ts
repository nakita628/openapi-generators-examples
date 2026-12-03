import { os } from '@orpc/server'
import {
  DescribeLoadBasedAutoScalingRequestSchema,
  DescribeLoadBasedAutoScalingResultSchema,
} from '../components'

export const postXAmzTargetOpsWorks20130218DescribeLoadBasedAutoScaling = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.DescribeLoadBasedAutoScaling',
    description:
      '<p>Describes load-based auto scaling configurations for specified layers.</p> <note> <p>You must specify at least one of the parameters.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(DescribeLoadBasedAutoScalingRequestSchema)
  .output(DescribeLoadBasedAutoScalingResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
