import { os } from '@orpc/server'
import { AssociateElasticIpRequestSchema } from '../components'

export const postXAmzTargetOpsWorks20130218AssociateElasticIp = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.AssociateElasticIp',
    description:
      '<p>Associates one of the stack\'s registered Elastic IP addresses with a specified instance. The address must first be registered with the stack by calling <a>RegisterElasticIp</a>. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/resources.html">Resource Management</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(AssociateElasticIpRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
