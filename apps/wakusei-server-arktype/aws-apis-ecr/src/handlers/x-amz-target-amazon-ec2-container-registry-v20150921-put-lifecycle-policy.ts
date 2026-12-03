import { os } from '@orpc/server'
import { PutLifecyclePolicyRequestSchema, PutLifecyclePolicyResponseSchema } from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921PutLifecyclePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.PutLifecyclePolicy',
    description:
      'Creates or updates the lifecycle policy for the specified repository. For more information, see <a href="https://docs.aws.amazon.com/AmazonECR/latest/userguide/LifecyclePolicies.html">Lifecycle policy template</a>.',
    successDescription: 'Success',
  })
  .input(PutLifecyclePolicyRequestSchema)
  .output(PutLifecyclePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
