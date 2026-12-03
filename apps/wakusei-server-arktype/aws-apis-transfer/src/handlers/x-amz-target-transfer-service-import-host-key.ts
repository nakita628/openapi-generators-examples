import { os } from '@orpc/server'
import { ImportHostKeyRequestSchema, ImportHostKeyResponseSchema } from '../components'

export const postXAmzTargetTransferServiceImportHostKey = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=TransferService.ImportHostKey',
    description:
      "Adds a host key to the server that's specified by the <code>ServerId</code> parameter.",
    successDescription: 'Success',
  })
  .input(ImportHostKeyRequestSchema)
  .output(ImportHostKeyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
