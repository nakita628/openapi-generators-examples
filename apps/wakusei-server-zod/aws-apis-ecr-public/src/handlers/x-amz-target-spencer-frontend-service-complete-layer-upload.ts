import { os } from '@orpc/server'
import { CompleteLayerUploadRequestSchema, CompleteLayerUploadResponseSchema } from '../components'

export const postXAmzTargetSpencerFrontendServiceCompleteLayerUpload = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SpencerFrontendService.CompleteLayerUpload',
    description:
      '<p>Informs Amazon ECR that the image layer upload is complete for a specified public registry, repository name, and upload ID. You can optionally provide a <code>sha256</code> digest of the image layer for data validation purposes.</p> <p>When an image is pushed, the CompleteLayerUpload API is called once for each new image layer to verify that the upload is complete.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
    successDescription: 'Success',
  })
  .input(CompleteLayerUploadRequestSchema)
  .output(CompleteLayerUploadResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
