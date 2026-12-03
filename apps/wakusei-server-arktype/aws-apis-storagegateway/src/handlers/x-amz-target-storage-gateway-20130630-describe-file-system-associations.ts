import { os } from '@orpc/server'
import {
  DescribeFileSystemAssociationsInputSchema,
  DescribeFileSystemAssociationsOutputSchema,
} from '../components'

export const postXAmzTargetStorageGateway20130630DescribeFileSystemAssociations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.DescribeFileSystemAssociations',
    description:
      'Gets the file system association information. This operation is only supported for FSx File Gateways.',
    successDescription: 'Success',
  })
  .input(DescribeFileSystemAssociationsInputSchema)
  .output(DescribeFileSystemAssociationsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
