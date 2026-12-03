import { os } from '@orpc/server'
import { AttachStaticIpRequestSchema, AttachStaticIpResultSchema } from '../components'

export const postXAmzTargetLightsail20161128AttachStaticIp = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.AttachStaticIp',
    description: 'Attaches a static IP address to a specific Amazon Lightsail instance.',
    successDescription: 'Success',
  })
  .input(AttachStaticIpRequestSchema)
  .output(AttachStaticIpResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
