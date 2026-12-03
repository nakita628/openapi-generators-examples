import { os } from '@orpc/server'
import { DeleteDeviceRequestSchema, DeleteDeviceResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessDeleteDevice = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.DeleteDevice',
    description: 'Removes a device from Alexa For Business.',
    successDescription: 'Success',
  })
  .input(DeleteDeviceRequestSchema)
  .output(DeleteDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
