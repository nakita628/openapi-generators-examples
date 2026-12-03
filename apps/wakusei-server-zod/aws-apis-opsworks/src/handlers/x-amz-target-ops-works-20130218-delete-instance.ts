import { os } from '@orpc/server'
import { DeleteInstanceRequestSchema } from '../components'

export const postXAmzTargetOpsWorks20130218DeleteInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.DeleteInstance',
    description:
      '<p>Deletes a specified instance, which terminates the associated Amazon EC2 instance. You must stop an instance before you can delete it.</p> <p>For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-delete.html">Deleting Instances</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(DeleteInstanceRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
