import { os } from '@orpc/server'
import { ListDeviceInstancesRequestSchema, ListDeviceInstancesResultSchema } from '../components'

export const postXAmzTargetDeviceFarm20150623ListDeviceInstances = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=DeviceFarm_20150623.ListDeviceInstances',
    description:
      'Returns information about the private device instances associated with one or more AWS accounts.',
    successDescription: 'Success',
  })
  .input(ListDeviceInstancesRequestSchema)
  .output(ListDeviceInstancesResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
