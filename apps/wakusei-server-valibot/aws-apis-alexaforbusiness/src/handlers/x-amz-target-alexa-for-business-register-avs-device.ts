import { os } from '@orpc/server'
import { RegisterAVSDeviceRequestSchema, RegisterAVSDeviceResponseSchema } from '../components'

export const postXAmzTargetAlexaForBusinessRegisterAVSDevice = os
  .route({
    method: 'POST',
    path: '/#X-Amz-Target=AlexaForBusiness.RegisterAVSDevice',
    description:
      'Registers an Alexa-enabled device built by an Original Equipment Manufacturer (OEM) using Alexa Voice Service (AVS).',
    successDescription: 'Success',
  })
  .input(RegisterAVSDeviceRequestSchema)
  .output(RegisterAVSDeviceResponseSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
