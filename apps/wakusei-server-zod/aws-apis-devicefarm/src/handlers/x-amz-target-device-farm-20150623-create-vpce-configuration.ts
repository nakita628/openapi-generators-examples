import { os } from '@orpc/server'
import {
  CreateVPCEConfigurationRequestSchema,
  CreateVPCEConfigurationResultSchema,
} from '../components'

export const postXAmzTargetDeviceFarm20150623CreateVPCEConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.CreateVPCEConfiguration',
    description:
      'Creates a configuration record in Device Farm for your Amazon Virtual Private Cloud (VPC) endpoint.',
    successDescription: 'Success',
  })
  .input(CreateVPCEConfigurationRequestSchema)
  .output(CreateVPCEConfigurationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
