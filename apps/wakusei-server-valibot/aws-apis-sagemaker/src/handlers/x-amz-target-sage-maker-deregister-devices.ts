import { os } from '@orpc/server'
import { DeregisterDevicesRequestSchema } from '../components'

export const postXAmzTargetSageMakerDeregisterDevices = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeregisterDevices',
    description:
      'Deregisters the specified devices. After you deregister a device, you will need to re-register the devices.',
    successDescription: 'Success',
  })
  .input(DeregisterDevicesRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
