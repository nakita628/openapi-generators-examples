import { os } from '@orpc/server'
import * as v from 'valibot'
import { GetDeviceRegistrationResultSchema } from '../components'

export const postGetDeviceRegistration = os
  .route({
    method: 'POST',
    path: '/GetDeviceRegistration',
    description: 'Use to check if a device is registered with SageMaker Edge Manager.',
    successDescription: 'Success',
  })
  .input(
    v.object({
      DeviceName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
          v.minCodePoints(1),
          v.maxCodePoints(63),
        ),
        v.description(
          'The unique name of the device you want to get the registration status from.',
        ),
      ),
      DeviceFleetName: v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/),
          v.minCodePoints(1),
          v.maxCodePoints(63),
        ),
        v.description('The name of the fleet that the device belongs to.'),
      ),
    }),
  )
  .output(GetDeviceRegistrationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
