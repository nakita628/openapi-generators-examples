import { os } from '@orpc/server'
import { ReleaseStaticIpRequestSchema, ReleaseStaticIpResultSchema } from '../components'

export const postXAmzTargetLightsail20161128ReleaseStaticIp = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.ReleaseStaticIp',
    description: 'Deletes a specific static IP from your account.',
    successDescription: 'Success',
  })
  .input(ReleaseStaticIpRequestSchema)
  .output(ReleaseStaticIpResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
