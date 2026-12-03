import { os } from '@orpc/server'
import { InitiateLayerUploadRequestSchema, InitiateLayerUploadResponseSchema } from '../components'

export const postXAmzTargetSpencerFrontendServiceInitiateLayerUpload = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SpencerFrontendService.InitiateLayerUpload',
    description:
      "<p>Notifies Amazon ECR that you intend to upload an image layer.</p> <p>When an image is pushed, the InitiateLayerUpload API is called once for each image layer that hasn't already been uploaded. Whether an image layer uploads is determined by the BatchCheckLayerAvailability API action.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>",
    successDescription: 'Success',
  })
  .input(InitiateLayerUploadRequestSchema)
  .output(InitiateLayerUploadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
