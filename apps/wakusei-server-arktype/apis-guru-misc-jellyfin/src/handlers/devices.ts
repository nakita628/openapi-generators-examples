import { os } from '@orpc/server'
import { type } from 'arktype'
import { DeviceInfoQueryResultSchema, DeviceInfoSchema, DeviceOptionsSchema } from '../components'

export const getDevices = os
  .route({
    method: 'GET',
    path: '/Devices',
    tags: ['Devices'],
    summary: 'Get Devices.',
    successDescription: 'Devices retrieved.',
  })
  .input(
    type({
      'supportsSync?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        )
          .or('null')
          .describe('Gets or sets a value indicating whether [supports synchronize].'),
      ),
      'userId?': type('string.uuid | null').describe('Gets or sets the user identifier.'),
    }),
  )
  .output(DeviceInfoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDevices = os
  .route({
    method: 'DELETE',
    path: '/Devices',
    tags: ['Devices'],
    summary: 'Deletes a device.',
    successStatus: 204,
    successDescription: 'Device deleted.',
  })
  .input(type({ id: type('string').describe('Device Id.') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesInfo = os
  .route({
    method: 'GET',
    path: '/Devices/Info',
    tags: ['Devices'],
    summary: 'Get info for a device.',
    successDescription: 'Device info retrieved.',
  })
  .input(type({ id: type('string').describe('Device Id.') }))
  .output(DeviceInfoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesOptions = os
  .route({
    method: 'GET',
    path: '/Devices/Options',
    tags: ['Devices'],
    summary: 'Get options for a device.',
    successDescription: 'Device options retrieved.',
  })
  .input(type({ id: type('string').describe('Device Id.') }))
  .output(DeviceOptionsSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesOptions = os
  .route({
    method: 'POST',
    path: '/Devices/Options',
    tags: ['Devices'],
    summary: 'Update device options.',
    successStatus: 204,
    successDescription: 'Device options updated.',
  })
  .input(type({ id: type('string').describe('Device Id.'), 'CustomName?': type('string | null') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
