import { os } from '@orpc/server'
import { DeleteChapCredentialsInputSchema, DeleteChapCredentialsOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630DeleteChapCredentials = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.DeleteChapCredentials',
    description:
      'Deletes Challenge-Handshake Authentication Protocol (CHAP) credentials for a specified iSCSI target and initiator pair. This operation is supported in volume and tape gateway types.',
    successDescription: 'Success',
  })
  .input(DeleteChapCredentialsInputSchema)
  .output(DeleteChapCredentialsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
