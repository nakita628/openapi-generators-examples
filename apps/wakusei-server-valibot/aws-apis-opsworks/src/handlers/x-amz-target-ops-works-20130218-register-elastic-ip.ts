import { os } from '@orpc/server'
import { RegisterElasticIpRequestSchema, RegisterElasticIpResultSchema } from '../components'

export const postXAmzTargetOpsWorks20130218RegisterElasticIp = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.RegisterElasticIp',
    description:
      '<p>Registers an Elastic IP address with a specified stack. An address can be registered with only one stack at a time. If the address is already registered, you must first deregister it by calling <a>DeregisterElasticIp</a>. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/resources.html">Resource Management</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(RegisterElasticIpRequestSchema)
  .output(RegisterElasticIpResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
