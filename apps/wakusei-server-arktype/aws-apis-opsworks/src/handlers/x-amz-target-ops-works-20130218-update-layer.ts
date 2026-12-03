import { os } from '@orpc/server'
import { UpdateLayerRequestSchema } from '../components'

export const postXAmzTargetOpsWorks20130218UpdateLayer = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.UpdateLayer',
    description:
      '<p>Updates a specified layer.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(UpdateLayerRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
