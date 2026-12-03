import { os } from '@orpc/server'
import {
  DescribeChapCredentialsInputSchema,
  DescribeChapCredentialsOutputSchema,
} from '../components'

export const postXAmzTargetStorageGateway20130630DescribeChapCredentials = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.DescribeChapCredentials',
    description:
      'Returns an array of Challenge-Handshake Authentication Protocol (CHAP) credentials information for a specified iSCSI target, one for each target-initiator pair. This operation is supported in the volume and tape gateway types.',
    successDescription: 'Success',
  })
  .input(DescribeChapCredentialsInputSchema)
  .output(DescribeChapCredentialsOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
