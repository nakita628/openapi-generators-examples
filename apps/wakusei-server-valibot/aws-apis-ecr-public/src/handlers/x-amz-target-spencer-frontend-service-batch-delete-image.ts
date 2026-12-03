import { os } from '@orpc/server'
import { BatchDeleteImageRequestSchema, BatchDeleteImageResponseSchema } from '../components'

export const postXAmzTargetSpencerFrontendServiceBatchDeleteImage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SpencerFrontendService.BatchDeleteImage',
    description:
      "<p>Deletes a list of specified images that are within a repository in a public registry. Images are specified with either an <code>imageTag</code> or <code>imageDigest</code>.</p> <p>You can remove a tag from an image by specifying the image's tag in your request. When you remove the last tag from an image, the image is deleted from your repository.</p> <p>You can completely delete an image (and all of its tags) by specifying the digest of the image in your request.</p>",
    successDescription: 'Success',
  })
  .input(BatchDeleteImageRequestSchema)
  .output(BatchDeleteImageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
