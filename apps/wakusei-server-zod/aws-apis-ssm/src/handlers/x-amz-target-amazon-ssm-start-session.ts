import { os } from '@orpc/server'
import { StartSessionRequestSchema, StartSessionResponseSchema } from '../components'

export const postXAmzTargetAmazonSSMStartSession = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.StartSession',
    description:
      '<p>Initiates a connection to a target (for example, a managed node) for a Session Manager session. Returns a URL and token that can be used to open a WebSocket connection for sending input and receiving outputs.</p> <note> <p>Amazon Web Services CLI usage: <code>start-session</code> is an interactive command that requires the Session Manager plugin to be installed on the client machine making the call. For information, see <a href="https://docs.aws.amazon.com/systems-manager/latest/userguide/session-manager-working-with-install-plugin.html">Install the Session Manager plugin for the Amazon Web Services CLI</a> in the <i>Amazon Web Services Systems Manager User Guide</i>.</p> <p>Amazon Web Services Tools for PowerShell usage: Start-SSMSession isn\'t currently supported by Amazon Web Services Tools for PowerShell on Windows local machines.</p> </note>',
    successDescription: 'Success',
  })
  .input(StartSessionRequestSchema)
  .output(StartSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
