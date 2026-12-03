import { os } from '@orpc/server'
import { DeleteHostKeyRequestSchema } from '../components'

export const postXAmzTargetTransferServiceDeleteHostKey = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.DeleteHostKey',
    description: "Deletes the host key that's specified in the <code>HoskKeyId</code> parameter.",
    successDescription: 'Success',
  })
  .input(DeleteHostKeyRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
