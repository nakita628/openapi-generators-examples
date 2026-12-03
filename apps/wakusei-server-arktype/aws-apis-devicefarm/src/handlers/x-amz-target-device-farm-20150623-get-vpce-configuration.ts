import { os } from '@orpc/server'
import { GetVPCEConfigurationRequestSchema, GetVPCEConfigurationResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623GetVPCEConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.GetVPCEConfiguration',
    description:
      'Returns information about the configuration settings for your Amazon Virtual Private Cloud (VPC) endpoint.',
    successDescription: 'Success',
  })
  .input(GetVPCEConfigurationRequestSchema)
  .output(GetVPCEConfigurationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
