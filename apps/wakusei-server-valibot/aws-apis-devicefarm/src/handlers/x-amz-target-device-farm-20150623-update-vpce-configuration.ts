import { os } from '@orpc/server'
import {
  UpdateVPCEConfigurationRequestSchema,
  UpdateVPCEConfigurationResultSchema,
} from '../components'

export const postXAmzTargetDeviceFarm20150623UpdateVPCEConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.UpdateVPCEConfiguration',
    description:
      'Updates information about an Amazon Virtual Private Cloud (VPC) endpoint configuration.',
    successDescription: 'Success',
  })
  .input(UpdateVPCEConfigurationRequestSchema)
  .output(UpdateVPCEConfigurationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
