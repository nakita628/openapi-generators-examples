import { os } from '@orpc/server'
import { GetInstanceRequestSchema, GetInstanceResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetInstance = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetInstance',
    description:
      'Returns information about a specific Amazon Lightsail instance, which is a virtual private server.',
    successDescription: 'Success',
  })
  .input(GetInstanceRequestSchema)
  .output(GetInstanceResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
