import { os } from '@orpc/server'
import { CreateStackRequestSchema, CreateStackResultSchema } from '../components'

export const postXAmzTargetOpsWorks20130218CreateStack = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.CreateStack',
    description:
      '<p>Creates a new stack. For more information, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/workingstacks-edit.html">Create a New Stack</a>.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have an attached policy that explicitly grants permissions. For more information about user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(CreateStackRequestSchema)
  .output(CreateStackResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
