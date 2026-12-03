import { os } from '@orpc/server'
import { GetBundlesRequestSchema, GetBundlesResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetBundles = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetBundles',
    description:
      '<p>Returns the bundles that you can apply to an Amazon Lightsail instance when you create it.</p> <p>A bundle describes the specifications of an instance, such as the monthly cost, amount of memory, the number of vCPUs, amount of storage space, and monthly network data transfer quota.</p> <note> <p>Bundles are referred to as <i>instance plans</i> in the Lightsail console.</p> </note>',
    successDescription: 'Success',
  })
  .input(GetBundlesRequestSchema)
  .output(GetBundlesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
