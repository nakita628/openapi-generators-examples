import { os } from '@orpc/server'
import {
  DeleteRepositoryPolicyRequestSchema,
  DeleteRepositoryPolicyResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteRepositoryPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteRepositoryPolicy',
    description: 'Deletes the repository policy associated with the specified repository.',
    successDescription: 'Success',
  })
  .input(DeleteRepositoryPolicyRequestSchema)
  .output(DeleteRepositoryPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
