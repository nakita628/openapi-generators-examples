import { os } from '@orpc/server'
import { PutImageRequestSchema, PutImageResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921PutImage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImage',
    description:
      '<p>Creates or updates the image manifest and tags associated with an image.</p> <p>When an image is pushed and all new image layers have been uploaded, the PutImage API is called once to create or update the image manifest and the tags associated with the image.</p> <note> <p>This operation is used by the Amazon ECR proxy and is not generally used by customers for pulling and pushing images. In most cases, you should use the <code>docker</code> CLI to pull, tag, and push images.</p> </note>',
    successDescription: 'Success',
  })
  .input(PutImageRequestSchema)
  .output(PutImageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
