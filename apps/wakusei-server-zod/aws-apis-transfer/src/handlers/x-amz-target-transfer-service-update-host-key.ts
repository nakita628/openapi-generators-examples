import { os } from '@orpc/server'
import { UpdateHostKeyRequestSchema, UpdateHostKeyResponseSchema } from '../components'

export const postXAmzTargetTransferServiceUpdateHostKey = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.UpdateHostKey',
    description:
      "Updates the description for the host key that's specified by the <code>ServerId</code> and <code>HostKeyId</code> parameters.",
    successDescription: 'Success',
  })
  .input(UpdateHostKeyRequestSchema)
  .output(UpdateHostKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
