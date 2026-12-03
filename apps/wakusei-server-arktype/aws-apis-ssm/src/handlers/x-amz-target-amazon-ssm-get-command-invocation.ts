import { os } from '@orpc/server'
import { GetCommandInvocationRequestSchema, GetCommandInvocationResultSchema } from '../components'

export const postXAmzTargetAmazonSSMGetCommandInvocation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.GetCommandInvocation',
    description:
      '<p>Returns detailed information about command execution for an invocation or plugin.</p> <p> <code>GetCommandInvocation</code> only gives the execution status of a plugin in a document. To get the command execution status on a specific managed node, use <a>ListCommandInvocations</a>. To get the command execution status across managed nodes, use <a>ListCommands</a>.</p>',
    successDescription: 'Success',
  })
  .input(GetCommandInvocationRequestSchema)
  .output(GetCommandInvocationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
