import { os } from '@orpc/server'
import {
  GetDistributionBundlesRequestSchema,
  GetDistributionBundlesResultSchema,
} from '../components'

export const postXAmzTargetLightsail20161128GetDistributionBundles = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetDistributionBundles',
    description:
      '<p>Returns the bundles that can be applied to your Amazon Lightsail content delivery network (CDN) distributions.</p> <p>A distribution bundle specifies the monthly network transfer quota and monthly cost of your distribution.</p>',
    successDescription: 'Success',
  })
  .input(GetDistributionBundlesRequestSchema)
  .output(GetDistributionBundlesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
