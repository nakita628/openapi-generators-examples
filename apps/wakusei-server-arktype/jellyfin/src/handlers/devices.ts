import { os } from '@orpc/server'
import { type } from 'arktype'
import {
  DeviceInfoDtoQueryResultSchema,
  DeviceInfoDtoSchema,
  DeviceOptionsDtoSchema,
} from '../components'

export const getDevices = os
  .route({
    method: 'GET',
    path: '/Devices',
    tags: ['Device'],
    summary: 'Get Devices.',
    successDescription: 'Devices retrieved.',
  })
  .input(type({ 'userId?': type('string.uuid') }))
  .output(DeviceInfoDtoQueryResultSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const deleteDevices = os
  .route({
    method: 'DELETE',
    path: '/Devices',
    tags: ['Device'],
    summary: 'Deletes devices.',
    successStatus: 204,
    successDescription: 'Device deleted.',
  })
  .input(
    type({
      'id?': type('unknown')
        .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
        .to('string[]'),
    }),
  )
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesInfo = os
  .route({
    method: 'GET',
    path: '/Devices/Info',
    tags: ['Device'],
    summary: 'Get info for a device.',
    successDescription: 'Device info retrieved.',
  })
  .input(type({ id: type('string') }))
  .output(DeviceInfoDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const getDevicesOptions = os
  .route({
    method: 'GET',
    path: '/Devices/Options',
    tags: ['Device'],
    summary: 'Get options for a device.',
    successDescription: 'Device options retrieved.',
  })
  .input(type({ id: type('string') }))
  .output(DeviceOptionsDtoSchema)
  .handler(async ({ input }) => { throw new Error('Not implemented') })

export const postDevicesOptions = os
  .route({
    method: 'POST',
    path: '/Devices/Options',
    tags: ['Device'],
    summary: 'Update device options.',
    successStatus: 204,
    successDescription: 'Device options updated.',
  })
  .input(type({ id: type('string') }))
  .handler(async ({ input }) => { throw new Error('Not implemented') })
