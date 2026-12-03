import { os } from '@orpc/server'
import {
  ResetDistributionCacheRequestSchema,
  ResetDistributionCacheResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128ResetDistributionCache = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.ResetDistributionCache',
    description:
      '<p>Deletes currently cached content from your Amazon Lightsail content delivery network (CDN) distribution.</p> <p>After resetting the cache, the next time a content request is made, your distribution pulls, serves, and caches it from the origin.</p>',
    successDescription: 'Success',
  })
  .input(ResetDistributionCacheRequestSchema)
  .output(ResetDistributionCacheResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
