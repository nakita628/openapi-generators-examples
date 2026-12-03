import { os } from '@orpc/server'
import { UpdateElasticIpRequestSchema } from '../components'

export const postXAmzTargetOpsWorks20130218UpdateElasticIp = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.UpdateElasticIp',
    description:
      '<p>Updates a registered Elastic IP address\'s name. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/resources.html">Resource Management</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(UpdateElasticIpRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
