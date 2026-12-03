import { os } from '@orpc/server'
import {
  DeletePullThroughCacheRuleRequestSchema,
  DeletePullThroughCacheRuleResponseSchema,
} from '../components'

export const postXAmzTargetAmazonEC2ContainerRegistryV20150921DeletePullThroughCacheRule = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AmazonEC2ContainerRegistry_V20150921.DeletePullThroughCacheRule',
    description: 'Deletes a pull through cache rule.',
    successDescription: 'Success',
  })
  .input(DeletePullThroughCacheRuleRequestSchema)
  .output(DeletePullThroughCacheRuleResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
