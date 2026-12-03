import { os } from '@orpc/server'
import { GetBucketBundlesRequestSchema, GetBucketBundlesResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetBucketBundles = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetBucketBundles',
    description:
      '<p>Returns the bundles that you can apply to a Amazon Lightsail bucket.</p> <p>The bucket bundle specifies the monthly cost, storage quota, and data transfer quota for a bucket.</p> <p>Use the <a href="https://docs.aws.amazon.com/lightsail/2016-11-28/api-reference/API_UpdateBucketBundle.html">UpdateBucketBundle</a> action to update the bundle for a bucket.</p>',
    successDescription: 'Success',
  })
  .input(GetBucketBundlesRequestSchema)
  .output(GetBucketBundlesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
