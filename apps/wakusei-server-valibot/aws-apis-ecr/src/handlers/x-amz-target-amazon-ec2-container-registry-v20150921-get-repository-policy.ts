import { os } from '@orpc/server'
import { GetRepositoryPolicyRequestSchema, GetRepositoryPolicyResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921GetRepositoryPolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetRepositoryPolicy',
    description: 'Retrieves the repository policy for the specified repository.',
    successDescription: 'Success',
  })
  .input(GetRepositoryPolicyRequestSchema)
  .output(GetRepositoryPolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
