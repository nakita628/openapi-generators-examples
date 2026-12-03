import { os } from '@orpc/server'
import { UpdateNFSFileShareInputSchema, UpdateNFSFileShareOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630UpdateNFSFileShare = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.UpdateNFSFileShare',
    description:
      '<p>Updates a Network File System (NFS) file share. This operation is only supported in S3 File Gateways.</p> <note> <p>To leave a file share field unchanged, set the corresponding input field to null.</p> </note> <p>Updates the following file share settings:</p> <ul> <li> <p>Default storage class for your S3 bucket</p> </li> <li> <p>Metadata defaults for your S3 bucket</p> </li> <li> <p>Allowed NFS clients for your file share</p> </li> <li> <p>Squash settings</p> </li> <li> <p>Write status of your file share</p> </li> </ul>',
    successDescription: 'Success',
  })
  .input(UpdateNFSFileShareInputSchema)
  .output(UpdateNFSFileShareOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
