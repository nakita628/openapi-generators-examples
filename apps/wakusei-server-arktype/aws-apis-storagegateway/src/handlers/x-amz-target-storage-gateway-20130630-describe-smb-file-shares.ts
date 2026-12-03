import { os } from '@orpc/server'
import { DescribeSMBFileSharesInputSchema, DescribeSMBFileSharesOutputSchema } from '../components'

export const postXAmzTargetStorageGateway20130630DescribeSMBFileShares = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.DescribeSMBFileShares',
    description:
      'Gets a description for one or more Server Message Block (SMB) file shares from a S3 File Gateway. This operation is only supported for S3 File Gateways.',
    successDescription: 'Success',
  })
  .input(DescribeSMBFileSharesInputSchema)
  .output(DescribeSMBFileSharesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
