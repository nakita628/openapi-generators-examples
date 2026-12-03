import { os } from '@orpc/server'
import {
  StartLifecyclePolicyPreviewRequestSchema,
  StartLifecyclePolicyPreviewResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921StartLifecyclePolicyPreview = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.StartLifecyclePolicyPreview',
    description:
      'Starts a preview of a lifecycle policy for the specified repository. This allows you to see the results before associating the lifecycle policy with the repository.',
    successDescription: 'Success',
  })
  .input(StartLifecyclePolicyPreviewRequestSchema)
  .output(StartLifecyclePolicyPreviewResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
