import { os } from '@orpc/server'
import { AllocateStaticIpRequestSchema, AllocateStaticIpResultSchema } from '../components'

export const postXAmzTargetLightsail20161128AllocateStaticIp = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.AllocateStaticIp',
    description: 'Allocates a static IP address.',
    successDescription: 'Success',
  })
  .input(AllocateStaticIpRequestSchema)
  .output(AllocateStaticIpResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
