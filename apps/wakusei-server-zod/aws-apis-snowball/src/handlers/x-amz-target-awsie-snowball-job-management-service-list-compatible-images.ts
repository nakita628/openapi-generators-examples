import { os } from '@orpc/server'
import * as z from 'zod'
import { ListCompatibleImagesResultSchema } from '../components'

export const postXAmzTargetAWSIESnowballJobManagementServiceListCompatibleImages = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AWSIESnowballJobManagementService.ListCompatibleImages',
    description:
      'This action returns a list of the different Amazon EC2 Amazon Machine Images (AMIs) that are owned by your Amazon Web Services accountthat would be supported for use on a Snow device. Currently, supported AMIs are based on the Amazon Linux-2, Ubuntu 20.04 LTS - Focal, or Ubuntu 22.04 LTS - Jammy images, available on the Amazon Web Services Marketplace. Ubuntu 16.04 LTS - Xenial (HVM) images are no longer supported in the Market, but still supported for use on devices through Amazon EC2 VM Import/Export and running locally in AMIs.',
    successDescription: 'Success',
  })
  .input(
    z.object({ MaxResults: z.string().exactOptional(), NextToken: z.string().exactOptional() }),
  )
  .output(ListCompatibleImagesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
