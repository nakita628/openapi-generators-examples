import { os } from '@orpc/server'
import {
  DescribeStorediSCSIVolumesInputSchema,
  DescribeStorediSCSIVolumesOutputSchema,
} from '../components'

export const postXAmzTargetStorageGateway20130630DescribeStorediSCSIVolumes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.DescribeStorediSCSIVolumes',
    description:
      'Returns the description of the gateway volumes specified in the request. The list of gateway volumes in the request must be from one gateway. In the response, Storage Gateway returns volume information sorted by volume ARNs. This operation is only supported in stored volume gateway type.',
    successDescription: 'Success',
  })
  .input(DescribeStorediSCSIVolumesInputSchema)
  .output(DescribeStorediSCSIVolumesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
