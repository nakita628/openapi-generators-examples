import { os } from '@orpc/server'
import { DeregisterEcsClusterRequestSchema } from '../components'

export const postXAmzTargetOpsWorks20130218DeregisterEcsCluster = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.DeregisterEcsCluster',
    description:
      '<p>Deregisters a specified Amazon ECS cluster from a stack. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-ecscluster.html#workinglayers-ecscluster-delete"> Resource Management</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html</a>.</p>',
    successDescription: 'Success',
  })
  .input(DeregisterEcsClusterRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
