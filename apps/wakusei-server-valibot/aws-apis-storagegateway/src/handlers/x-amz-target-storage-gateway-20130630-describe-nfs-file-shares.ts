import { os } from '@orpc/server'
import { DescribeNFSFileSharesInputSchema, DescribeNFSFileSharesOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630DescribeNFSFileShares = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.DescribeNFSFileShares',
    description:
      'Gets a description for one or more Network File System (NFS) file shares from an S3 File Gateway. This operation is only supported for S3 File Gateways.',
    successDescription: 'Success',
  })
  .input(DescribeNFSFileSharesInputSchema)
  .output(DescribeNFSFileSharesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
