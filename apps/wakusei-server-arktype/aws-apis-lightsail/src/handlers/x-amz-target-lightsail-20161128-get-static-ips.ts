import { os } from '@orpc/server'
import { GetStaticIpsRequestSchema, GetStaticIpsResultSchema } from '../components'

export const postXAmzTargetLightsail20161128GetStaticIps = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=Lightsail_20161128.GetStaticIps',
    description: "Returns information about all static IPs in the user's account.",
    successDescription: 'Success',
  })
  .input(GetStaticIpsRequestSchema)
  .output(GetStaticIpsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
