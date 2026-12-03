import { os } from '@orpc/server'
import { GetDistributionsRequestSchema, GetDistributionsResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetDistributions = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetDistributions',
    description:
      'Returns information about one or more of your Amazon Lightsail content delivery network (CDN) distributions.',
    successDescription: 'Success',
  })
  .input(GetDistributionsRequestSchema)
  .output(GetDistributionsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
