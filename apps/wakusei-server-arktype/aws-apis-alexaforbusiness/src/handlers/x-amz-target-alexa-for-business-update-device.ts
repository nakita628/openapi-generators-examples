import { os } from '@orpc/server'
import { UpdateDeviceRequestSchema, UpdateDeviceResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessUpdateDevice = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.UpdateDevice',
    description: 'Updates the device name by device ARN.',
    successDescription: 'Success',
  })
  .input(UpdateDeviceRequestSchema)
  .output(UpdateDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
