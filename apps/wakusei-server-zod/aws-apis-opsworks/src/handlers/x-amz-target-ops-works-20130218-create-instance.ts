import { os } from '@orpc/server'
import { CreateInstanceRequestSchema, CreateInstanceResultSchema } from '../components'

export const postXAmzTargetOpsWorks20130218CreateInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.CreateInstance',
    description:
      '<p>Creates an instance in a specified stack. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workinginstances-add.html">Adding an Instance to a Layer</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(CreateInstanceRequestSchema)
  .output(CreateInstanceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
