import { os } from '@orpc/server'
import {
  GetHostnameSuggestionRequestSchema,
  GetHostnameSuggestionResultSchema,
} from '../components'

export const postXAmzTargetOpsWorks20130218GetHostnameSuggestion = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=OpsWorks_20130218.GetHostnameSuggestion',
    description:
      '<p>Gets a generated host name for the specified layer, based on the current host name theme.</p> <p> <b>Required Permissions</b>: To use this action, an IAM user must have a Manage permissions level for the stack, or an attached policy that explicitly grants permissions. For more information on user permissions, see <a href="https://docs.aws.amazon.com/opsworks/latest/userguide/opsworks-security-users.html">Managing User Permissions</a>.</p>',
    successDescription: 'Success',
  })
  .input(GetHostnameSuggestionRequestSchema)
  .output(GetHostnameSuggestionResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
