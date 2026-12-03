import { os } from '@orpc/server'
import { GetInstancesRequestSchema, GetInstancesResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetInstances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetInstances',
    description:
      'Returns information about all Amazon Lightsail virtual private servers, or <i>instances</i>.',
    successDescription: 'Success',
  })
  .input(GetInstancesRequestSchema)
  .output(GetInstancesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
