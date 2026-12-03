import { os } from '@orpc/server'
import {
  GetDistributionLatestCacheResetRequestSchema,
  GetDistributionLatestCacheResetResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128GetDistributionLatestCacheReset = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetDistributionLatestCacheReset',
    description:
      'Returns the timestamp and status of the last cache reset of a specific Amazon Lightsail content delivery network (CDN) distribution.',
    successDescription: 'Success',
  })
  .input(GetDistributionLatestCacheResetRequestSchema)
  .output(GetDistributionLatestCacheResetResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
