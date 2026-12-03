import { os } from '@orpc/server'
import { AssignVolumeRequestSchema } from '../components'

export const postXAmzTargetOpsWorks20130218AssignVolume = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.AssignVolume',
    description:
      '<p>Assigns one of the stack\'s registered Amazon EBS volumes to a specified instance. The volume must first be registered with the stack by calling <a>RegisterVolume</a>. After you register the volume, you must call <a>UpdateVolume</a> to specify a mount point before calling <code>AssignVolume</code>. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/resources.html">Resource Management</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(AssignVolumeRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
