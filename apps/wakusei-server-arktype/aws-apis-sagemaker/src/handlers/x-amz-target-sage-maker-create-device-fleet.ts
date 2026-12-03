import { os } from '@orpc/server'
import { CreateDeviceFleetRequestSchema } from '../components'

export const postXAmzTargetSageMakerCreateDeviceFleet = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.CreateDeviceFleet',
    description: 'Creates a device fleet.',
    successDescription: 'Success',
  })
  .input(CreateDeviceFleetRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
