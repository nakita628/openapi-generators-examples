import { os } from '@orpc/server'
import { BatchGetImageRequestSchema, BatchGetImageResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921BatchGetImage = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.BatchGetImage',
    description:
      '<p>Gets detailed information for an image. Images are specified with either an <code>imageTag</code> or <code>imageDigest</code>.</p> <p>When an image is pulled, the BatchGetImage API is called once to retrieve the image manifest.</p>',
    successDescription: 'Success',
  })
  .input(BatchGetImageRequestSchema)
  .output(BatchGetImageResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
