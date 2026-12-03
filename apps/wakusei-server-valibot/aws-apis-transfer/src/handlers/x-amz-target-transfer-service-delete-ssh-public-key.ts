import { os } from '@orpc/server'
import { DeleteSshPublicKeyRequestSchema } from '../components'

export const postXAmzTargetTransferServiceDeleteSshPublicKey = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.DeleteSshPublicKey',
    description: "Deletes a user's Secure Shell (SSH) public key.",
    successDescription: 'Success',
  })
  .input(DeleteSshPublicKeyRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
