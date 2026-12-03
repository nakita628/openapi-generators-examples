import { os } from '@orpc/server'
import { SetTimeBasedAutoScalingRequestSchema } from '../components'

export const postXAmzTargetOpsWorks20130218SetTimeBasedAutoScaling = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.SetTimeBasedAutoScaling',
    description:
      '<p>Specify the time-based auto scaling configuration for a specified instance. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-autoscaling.html">Managing Load with Time-based and Load-based Instances</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(SetTimeBasedAutoScalingRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
