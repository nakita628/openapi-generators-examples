import { os } from '@orpc/server'
import { CloneStackRequestSchema, CloneStackResultSchema } from '../components'

export const postXAmzTargetOpsWorks20130218CloneStack = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.CloneStack',
    description:
      '<p>Creates a clone of a specified stack. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-cloning.html">Clone a Stack</a>. By default, all parameters are set to the values used by the parent stack.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(CloneStackRequestSchema)
  .output(CloneStackResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
