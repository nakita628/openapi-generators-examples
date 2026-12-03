import { os } from '@orpc/server'
import * as z from 'zod'
import { GetDeviceRegistrationResultSchema } from '../components'

export const postGetDeviceRegistration = os
  .route({
    method: 'POST',
    path: '/GetDeviceRegistration',
    description: 'Use to check if a device is registered with SageMaker Edge Manager.',
    successDescription: 'Success',
  })
  .input(
    z.object({
      DeviceName: z
        .string()
        .regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
        .min(1)
        .max(63)
        .meta({
          description:
            'The unique name of the device you want to get the registration status from.',
        }),
      DeviceFleetName: z
        .string()
        .regex(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
        .min(1)
        .max(63)
        .meta({ description: 'The name of the fleet that the device belongs to.' }),
    }),
  )
  .output(GetDeviceRegistrationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
