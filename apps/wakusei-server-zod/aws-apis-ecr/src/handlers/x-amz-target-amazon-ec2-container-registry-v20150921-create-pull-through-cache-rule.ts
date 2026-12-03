import { os } from '@orpc/server'
import {
  CreatePullThroughCacheRuleRequestSchema,
  CreatePullThroughCacheRuleResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921CreatePullThroughCacheRule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.CreatePullThroughCacheRule',
    description:
      'Creates a pull through cache rule. A pull through cache rule provides a way to cache images from an external public registry in your Amazon ECR private registry.',
    successDescription: 'Success',
  })
  .input(CreatePullThroughCacheRuleRequestSchema)
  .output(CreatePullThroughCacheRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
