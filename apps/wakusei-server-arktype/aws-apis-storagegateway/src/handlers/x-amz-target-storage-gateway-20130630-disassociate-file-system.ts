import { os } from '@orpc/server'
import {
  DisassociateFileSystemInputSchema,
  DisassociateFileSystemOutputSchema,
} from '../components'

export const postXAmzTargetStorageGateway20130630DisassociateFileSystem = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.DisassociateFileSystem',
    description:
      'Disassociates an Amazon FSx file system from the specified gateway. After the disassociation process finishes, the gateway can no longer access the Amazon FSx file system. This operation is only supported in the FSx File Gateway type.',
    successDescription: 'Success',
  })
  .input(DisassociateFileSystemInputSchema)
  .output(DisassociateFileSystemOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
