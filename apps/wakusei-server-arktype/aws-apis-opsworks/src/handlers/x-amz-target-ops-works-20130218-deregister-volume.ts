import { os } from '@orpc/server'
import { DeregisterVolumeRequestSchema } from '../components'

export const postXAmzTargetOpsWorks20130218DeregisterVolume = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.DeregisterVolume',
    description:
      '<p>Deregisters an Amazon EBS volume. The volume can then be registered by another stack. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/resources.html">Resource Management</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(DeregisterVolumeRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
