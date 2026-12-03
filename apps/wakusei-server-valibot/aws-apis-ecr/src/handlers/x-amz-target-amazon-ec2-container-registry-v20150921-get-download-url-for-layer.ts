import { os } from '@orpc/server'
import {
  GetDownloadUrlForLayerRequestSchema,
  GetDownloadUrlForLayerResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921GetDownloadUrlForLayer = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetDownloadUrlForLayer',
    description:
      '<p>Retrieves the pre-signed Amazon S3 download URL corresponding to an image layer. You can only get URLs for image layers that are referenced in an image.</p> <p>When an image is pulled, the GetDownloadUrlForLayer API is called once per image layer that is not already cached.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
    successDescription: 'Success',
  })
  .input(GetDownloadUrlForLayerRequestSchema)
  .output(GetDownloadUrlForLayerResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
