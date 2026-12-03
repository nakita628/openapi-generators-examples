import { os } from '@orpc/server'
import { RegisterDevicesRequestSchema } from '../components'

export const postXAmzTargetSageMakerRegisterDevices = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=SageMaker.RegisterDevices',
    description: 'Register devices.',
    successDescription: 'Success',
  })
  .input(RegisterDevicesRequestSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
