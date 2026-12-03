import { os } from '@orpc/server'
import { UpdateInstanceRequestSchema } from '../components'

export const postXAmzTargetOpsWorks20130218UpdateInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.UpdateInstance',
    description:
      '<p>Updates a specified instance.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(UpdateInstanceRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
