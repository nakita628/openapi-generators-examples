import { os } from '@orpc/server'
import { CompleteLayerUploadRequestSchema, CompleteLayerUploadResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921CompleteLayerUpload = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CompleteLayerUpload',
    description:
      '<p>Informs Amazon ECR that the image layer upload has completed for a specified registry, repository name, and upload ID. You can optionally provide a <code>sha256</code> digest of the image layer for data validation purposes.</p> <p>When an image is pushed, the CompleteLayerUpload API is called once per each new image layer to verify that the upload has completed.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
    successDescription: 'Success',
  })
  .input(CompleteLayerUploadRequestSchema)
  .output(CompleteLayerUploadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
