import { os } from '@orpc/server'
import { AssociateFileSystemInputSchema, AssociateFileSystemOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630AssociateFileSystem = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.AssociateFileSystem',
    description:
      'Associate an Amazon FSx file system with the FSx File Gateway. After the association process is complete, the file shares on the Amazon FSx file system are available for access through the gateway. This operation only supports the FSx File Gateway type.',
    successDescription: 'Success',
  })
  .input(AssociateFileSystemInputSchema)
  .output(AssociateFileSystemOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
