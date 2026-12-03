import { os } from '@orpc/server'
import { ResumeSessionRequestSchema, ResumeSessionResponseSchema } from '../components'

export const postXAmzTargetAmazonSSMResumeSession = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.ResumeSession',
    description:
      "<p>Reconnects a session to a managed node after it has been disconnected. Connections can be resumed for disconnected sessions, but not terminated sessions.</p> <note> <p>This command is primarily for use by client machines to automatically reconnect during intermittent network issues. It isn't intended for any other use.</p> </note>",
    successDescription: 'Success',
  })
  .input(ResumeSessionRequestSchema)
  .output(ResumeSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
