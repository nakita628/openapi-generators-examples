import { os } from '@orpc/server'
import { TerminateSessionRequestSchema, TerminateSessionResponseSchema } from '../components'

export const postXAmzTargetAmazonAthenaTerminateSession = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonAthena.TerminateSession',
    description:
      'Terminates an active session. A <code>TerminateSession</code> call on a session that is already inactive (for example, in a <code>FAILED</code>, <code>TERMINATED</code> or <code>TERMINATING</code> state) succeeds but has no effect. Calculations running in the session when <code>TerminateSession</code> is called are forcefully stopped, but may display as <code>FAILED</code> instead of <code>STOPPED</code>.',
    successDescription: 'Success',
  })
  .input(TerminateSessionRequestSchema)
  .output(TerminateSessionResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
