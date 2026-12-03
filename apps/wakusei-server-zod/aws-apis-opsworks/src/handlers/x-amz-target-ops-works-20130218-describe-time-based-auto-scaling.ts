import { os } from '@orpc/server'
import {
  DescribeTimeBasedAutoScalingRequestSchema,
  DescribeTimeBasedAutoScalingResultSchema,
} from '../components'

export const postXAmzTargetOpsWorks20130218DescribeTimeBasedAutoScaling = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.DescribeTimeBasedAutoScaling',
    description:
      '<p>Describes time-based auto scaling configurations for specified instances.</p> <note> <p>You must specify at least one of the parameters.</p> </note> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Show, Deploy, or Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(DescribeTimeBasedAutoScalingRequestSchema)
  .output(DescribeTimeBasedAutoScalingResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
