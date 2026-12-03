import { os } from '@orpc/server'
import { DetachStaticIpRequestSchema, DetachStaticIpResultSchema } from '../components'

export const postXAmzTargetLightsail20161128DetachStaticIp = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.DetachStaticIp',
    description: 'Detaches a static IP from the Amazon Lightsail instance to which it is attached.',
    successDescription: 'Success',
  })
  .input(DetachStaticIpRequestSchema)
  .output(DetachStaticIpResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
