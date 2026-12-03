import { os } from '@orpc/server'
import { StartFileTransferRequestSchema, StartFileTransferResponseSchema } from '../components'

export const postXAmzTargetTransferServiceStartFileTransfer = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.StartFileTransfer',
    description:
      'Begins an outbound file transfer to a remote AS2 server. You specify the <code>ConnectorId</code> and the file paths for where to send the files. ',
    successDescription: 'Success',
  })
  .input(StartFileTransferRequestSchema)
  .output(StartFileTransferResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
