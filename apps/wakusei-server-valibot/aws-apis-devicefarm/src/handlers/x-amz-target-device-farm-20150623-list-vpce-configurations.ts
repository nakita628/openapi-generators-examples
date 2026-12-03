import { os } from '@orpc/server'
import {
  ListVPCEConfigurationsRequestSchema,
  ListVPCEConfigurationsResultSchema,
} from '../components'

export const postXAmzTargetDeviceFarm20150623ListVPCEConfigurations = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListVPCEConfigurations',
    description:
      'Returns information about all Amazon Virtual Private Cloud (VPC) endpoint configurations in the AWS account.',
    successDescription: 'Success',
  })
  .input(ListVPCEConfigurationsRequestSchema)
  .output(ListVPCEConfigurationsResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
