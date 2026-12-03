import { os } from '@orpc/server'
import {
  DeleteVPCEConfigurationRequestSchema,
  DeleteVPCEConfigurationResultSchema,
} from '../components'

export const postXAmzTargetDeviceFarm20150623DeleteVPCEConfiguration = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.DeleteVPCEConfiguration',
    description: 'Deletes a configuration for your Amazon Virtual Private Cloud (VPC) endpoint.',
    successDescription: 'Success',
  })
  .input(DeleteVPCEConfigurationRequestSchema)
  .output(DeleteVPCEConfigurationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
