import { os } from '@orpc/server'
import { TerminateSessionRequestSchema, TerminateSessionResponseSchema } from '../components'

export const postXAmzTargetAmazonSSMTerminateSession = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonSSM.TerminateSession',
    description:
      "Permanently ends a session and closes the data connection between the Session Manager client and SSM Agent on the managed node. A terminated session can't be resumed.",
    successDescription: 'Success',
  })
  .input(TerminateSessionRequestSchema)
  .output(TerminateSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
