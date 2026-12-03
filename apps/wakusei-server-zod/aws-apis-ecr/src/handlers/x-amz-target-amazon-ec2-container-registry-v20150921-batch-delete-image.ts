import { os } from '@orpc/server'
import { BatchDeleteImageRequestSchema, BatchDeleteImageResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921BatchDeleteImage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchDeleteImage',
    description:
      "<p>Deletes a list of specified images within a repository. Images are specified with either an <code>imageTag</code> or <code>imageDigest</code>.</p> <p>You can remove a tag from an image by specifying the image's tag in your request. When you remove the last tag from an image, the image is deleted from your repository.</p> <p>You can completely delete an image (and all of its tags) by specifying the image's digest in your request.</p>",
    successDescription: 'Success',
  })
  .input(BatchDeleteImageRequestSchema)
  .output(BatchDeleteImageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
