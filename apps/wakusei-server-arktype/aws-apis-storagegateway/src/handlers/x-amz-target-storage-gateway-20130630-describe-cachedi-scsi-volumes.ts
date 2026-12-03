import { os } from '@orpc/server'
import {
  DescribeCachediSCSIVolumesInputSchema,
  DescribeCachediSCSIVolumesOutputSchema,
} from '../components'

export const postXAmzTargetStorageGateway20130630DescribeCachediSCSIVolumes = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=StorageGateway_20130630.DescribeCachediSCSIVolumes',
    description:
      '<p>Returns a description of the gateway volumes specified in the request. This operation is only supported in the cached volume gateway types.</p> <p>The list of gateway volumes in the request must be from one gateway. In the response, Storage Gateway returns volume information sorted by volume Amazon Resource Name (ARN).</p>',
    successDescription: 'Success',
  })
  .input(DescribeCachediSCSIVolumesInputSchema)
  .output(DescribeCachediSCSIVolumesOutputSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
