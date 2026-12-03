import { os } from '@orpc/server'
import {
  UpdateFileSystemAssociationInputSchema,
  UpdateFileSystemAssociationOutputSchema,
} from '../components'

export const postXAmzTargetStorageGateway20130630UpdateFileSystemAssociation = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.UpdateFileSystemAssociation',
    description:
      'Updates a file system association. This operation is only supported in the FSx File Gateways.',
    successDescription: 'Success',
  })
  .input(UpdateFileSystemAssociationInputSchema)
  .output(UpdateFileSystemAssociationOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
