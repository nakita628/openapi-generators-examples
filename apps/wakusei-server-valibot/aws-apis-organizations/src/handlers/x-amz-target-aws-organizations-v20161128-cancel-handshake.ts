import { os } from '@orpc/server'
import { CancelHandshakeRequestSchema, CancelHandshakeResponseSchema } from '../components'

export const postXAmzTargetAWSOrganizationsV20161128CancelHandshake = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSOrganizationsV20161128.CancelHandshake',
    description:
      "<p>Cancels a handshake. Canceling a handshake sets the handshake state to <code>CANCELED</code>.</p> <p>This operation can be called only from the account that originated the handshake. The recipient of the handshake can't cancel it, but can use <a>DeclineHandshake</a> instead. After a handshake is canceled, the recipient can no longer respond to that handshake.</p> <p>After you cancel a handshake, it continues to appear in the results of relevant APIs for only 30 days. After that, it's deleted.</p>",
    successDescription: 'Success',
  })
  .input(CancelHandshakeRequestSchema)
  .output(CancelHandshakeResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
