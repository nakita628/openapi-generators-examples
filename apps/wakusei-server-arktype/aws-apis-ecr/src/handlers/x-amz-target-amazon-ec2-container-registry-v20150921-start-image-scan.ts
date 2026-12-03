import { os } from '@orpc/server'
import { StartImageScanRequestSchema, StartImageScanResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921StartImageScan = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartImageScan',
    description:
      'Starts an image vulnerability scan. An image scan can only be started once per 24 hours on an individual image. This limit includes if an image was scanned on initial push. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-scanning.html">Image scanning</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
    successDescription: 'Success',
  })
  .input(StartImageScanRequestSchema)
  .output(StartImageScanResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
