import { os } from '@orpc/server'
import { GetStaticIpRequestSchema, GetStaticIpResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetStaticIp = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetStaticIp',
    description: 'Returns information about an Amazon Lightsail static IP.',
    successDescription: 'Success',
  })
  .input(GetStaticIpRequestSchema)
  .output(GetStaticIpResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
