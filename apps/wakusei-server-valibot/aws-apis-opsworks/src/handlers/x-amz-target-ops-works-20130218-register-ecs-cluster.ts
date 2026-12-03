import { os } from '@orpc/server'
import { RegisterEcsClusterRequestSchema, RegisterEcsClusterResultSchema } from '../components'

export const postXAmzTargetOpsWorks20130218RegisterEcsCluster = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.RegisterEcsCluster',
    description:
      '<p>Registers a specified Amazon ECS cluster with a stack. You can register only one cluster with a stack. A cluster can be registered with only one stack. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinglayers-ecscluster.html"> Resource Management</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html"> Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(RegisterEcsClusterRequestSchema)
  .output(RegisterEcsClusterResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
