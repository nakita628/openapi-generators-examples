import { os } from '@orpc/server'
import {
  PutImageTagMutabilityRequestSchema,
  PutImageTagMutabilityResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921PutImageTagMutability = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutImageTagMutability',
    description:
      'Updates the image tag mutability settings for the specified repository. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/image-tag-mutability.html">Image tag mutability</a> in the <i>Amazon Elastic Container Registry User Guide</i>.',
    successDescription: 'Success',
  })
  .input(PutImageTagMutabilityRequestSchema)
  .output(PutImageTagMutabilityResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
