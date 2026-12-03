import { os } from '@orpc/server'
import { GetDeviceRequestSchema, GetDeviceResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessGetDevice = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.GetDevice',
    description: 'Gets the details of a device by device ARN.',
    successDescription: 'Success',
  })
  .input(GetDeviceRequestSchema)
  .output(GetDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
