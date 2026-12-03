import { os } from '@orpc/server'
import { GetLifecyclePolicyRequestSchema, GetLifecyclePolicyResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921GetLifecyclePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.GetLifecyclePolicy',
    description: 'Retrieves the lifecycle policy for the specified repository.',
    successDescription: 'Success',
  })
  .input(GetLifecyclePolicyRequestSchema)
  .output(GetLifecyclePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
