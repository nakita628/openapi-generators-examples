import { os } from '@orpc/server'
import { DeleteServerRequestSchema } from '../components'

export const postXAmzTargetTransferServiceDeleteServer = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.DeleteServer',
    description:
      '<p>Deletes the file transfer protocol-enabled server that you specify.</p> <p>No response returns from this operation.</p>',
    successDescription: 'Success',
  })
  .input(DeleteServerRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
