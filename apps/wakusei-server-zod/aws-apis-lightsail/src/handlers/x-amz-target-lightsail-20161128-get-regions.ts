import { os } from '@orpc/server'
import { GetRegionsRequestSchema, GetRegionsResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetRegions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetRegions',
    description:
      'Returns a list of all valid regions for Amazon Lightsail. Use the <code>include availability zones</code> parameter to also return the Availability Zones in a region.',
    successDescription: 'Success',
  })
  .input(GetRegionsRequestSchema)
  .output(GetRegionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
