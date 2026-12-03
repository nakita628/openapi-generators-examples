import { os } from '@orpc/server'
import {
  DeleteLifecyclePolicyRequestSchema,
  DeleteLifecyclePolicyResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DeleteLifecyclePolicy = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeleteLifecyclePolicy',
    description: 'Deletes the lifecycle policy associated with the specified repository.',
    successDescription: 'Success',
  })
  .input(DeleteLifecyclePolicyRequestSchema)
  .output(DeleteLifecyclePolicyResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
