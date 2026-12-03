import { os } from '@orpc/server'
import { InitiateLayerUploadRequestSchema, InitiateLayerUploadResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921InitiateLayerUpload = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.InitiateLayerUpload',
    description:
      '<p>Notifies Amazon ECR that you intend to upload an image layer.</p> <p>When an image is pushed, the InitiateLayerUpload API is called once per image layer that has not already been uploaded. Whether or not an image layer has been uploaded is determined by the BatchCheckLayerAvailability API action.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
    successDescription: 'Success',
  })
  .input(InitiateLayerUploadRequestSchema)
  .output(InitiateLayerUploadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
