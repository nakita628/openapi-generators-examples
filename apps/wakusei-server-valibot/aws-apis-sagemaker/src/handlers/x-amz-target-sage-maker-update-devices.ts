import { os } from '@orpc/server'
import { UpdateDevicesRequestSchema } from '../components'

export const postXAmzTargetSageMakerUpdateDevices = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateDevices',
    description: 'Updates one or more devices in a fleet.',
    successDescription: 'Success',
  })
  .input(UpdateDevicesRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
