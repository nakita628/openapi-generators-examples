import { os } from '@orpc/server'
import { GetInstanceStateRequestSchema, GetInstanceStateResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetInstanceState = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetInstanceState',
    description: 'Returns the state of a specific instance. Works on one instance at a time.',
    successDescription: 'Success',
  })
  .input(GetInstanceStateRequestSchema)
  .output(GetInstanceStateResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
