import { os } from '@orpc/server'
import { type } from 'arktype'
import { GetDeviceRegistrationResultSchema } from '../components'

export const postGetDeviceRegistration = os
  .route({
    method: 'POST',
    path: '/GetDeviceRegistration',
    description: 'Use to check if a device is registered with SageMaker Edge Manager.',
    successDescription: 'Success',
  })
  .input(
    type({
      DeviceName: type('string')
        .and(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('The unique name of the device you want to get the registration status from.'),
      DeviceFleetName: type('string')
        .and(/^[a-zA-Z0-9](-*_*[a-zA-Z0-9])*$/)
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 63 || ctx.mustBe('at most 63 characters'))
        .describe('The name of the fleet that the device belongs to.'),
    }),
  )
  .output(GetDeviceRegistrationResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })
