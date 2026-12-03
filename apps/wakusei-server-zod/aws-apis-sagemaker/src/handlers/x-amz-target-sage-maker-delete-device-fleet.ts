import { os } from '@orpc/server'
import { DeleteDeviceFleetRequestSchema } from '../components'

export const postXAmzTargetSageMakerDeleteDeviceFleet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.DeleteDeviceFleet',
    description: 'Deletes a fleet.',
    successDescription: 'Success',
  })
  .input(DeleteDeviceFleetRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
