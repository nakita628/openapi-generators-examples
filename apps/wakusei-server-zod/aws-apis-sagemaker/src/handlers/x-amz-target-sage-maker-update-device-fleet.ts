import { os } from '@orpc/server'
import { UpdateDeviceFleetRequestSchema } from '../components'

export const postXAmzTargetSageMakerUpdateDeviceFleet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.UpdateDeviceFleet',
    description: 'Updates a fleet of devices.',
    successDescription: 'Success',
  })
  .input(UpdateDeviceFleetRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
