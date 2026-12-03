import { os } from '@orpc/server'
import { UpdateServerRequestSchema, UpdateServerResponseSchema } from '../components'

export const postXAmzTargetTransferServiceUpdateServer = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.UpdateServer',
    description:
      "<p>Updates the file transfer protocol-enabled server's properties after that server has been created.</p> <p>The <code>UpdateServer</code> call returns the <code>ServerId</code> of the server you updated.</p>",
    successDescription: 'Success',
  })
  .input(UpdateServerRequestSchema)
  .output(UpdateServerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
